import request from 'supertest';
import express from 'express';
import router from '../src/routes/routes.js';
import connection from '../src/connection/connection.js';
import { signToken } from '../src/services/jwtTokenService.js';
import { canCompleteAppointment } from '../src/services/userPermissions.js';
import type { User, UserRole } from '../src/types/entities/user.interface.js';
import {
    insertManager,
    insertShop,
    insertUser,
    insertBarber,
    insertService,
    insertAppointment,
    insertReceptionist,
    cleanupFixtures,
    getSeededShiftId,
} from './helpers/availabilityFixtures.js';

const { connectDB, closeDB, getPool } = connection;

const app = express();
app.use(express.json());
app.use('/api', router);

const mintToken = (id: string, role: UserRole, email: string): string => signToken({ id, role, email } as User);

const A = 'a0000000-0000-0000-0000-000000000001';
const B = 'b0000000-0000-0000-0000-000000000002';
const SHOP = 'c0000000-0000-0000-0000-000000000003';
const MISSING_ID = '3f2b8c1e-5d4a-4e6f-9a7b-1c2d3e4f5a6b';
const MS_PER_MINUTE = 60_000;

type Status = 'scheduled' | 'rescheduled' | 'checked_in' | 'completed' | 'cancelled' | 'no_show';

describe('canCompleteAppointment', () => {
    const appointment = { shopId: SHOP };

    test('solo recepción de la misma sucursal puede completar', () => {
        expect(canCompleteAppointment({ id: A, role: 'receptionist' }, appointment, SHOP)).toBe(true);
        expect(canCompleteAppointment({ id: A, role: 'receptionist' }, appointment, B)).toBe(false);
        expect(canCompleteAppointment({ id: A, role: 'receptionist' }, appointment)).toBe(false);
        expect(canCompleteAppointment({ id: B, role: 'manager' }, appointment, null)).toBe(false);
        expect(canCompleteAppointment({ id: A, role: 'client' }, appointment, null)).toBe(false);
    });
});

describe('PUT /appointments/:id/complete', () => {
    let shopId: string;
    let otherShopId: string;
    let managerToken: string;
    let receptionistToken: string;
    let foreignReceptionistToken: string;
    let barberId: string;
    let serviceId: string;
    let clientId: string;
    let clientToken: string;

    const complete = (token: string, id: string) =>
        request(app).put(`/api/appointments/${id}/complete`).set('Authorization', `Bearer ${token}`);

    const minutesFromNow = (minutes: number) => new Date(Date.now() + minutes * MS_PER_MINUTE);

    /* Por defecto, una cita en curso que aún no termina: el job de auto-completado no la toca. */
    const mk = async (options?: { status?: Status; clientId?: string | null; withService?: boolean }) => {
        const start = minutesFromNow(-5);
        const end = minutesFromNow(25);
        const owner = options?.clientId === undefined ? clientId : options.clientId;
        const id = await insertAppointment(shopId, barberId, start, end, {
            ...(owner ? { clientId: owner } : {}),
            status: options?.status ?? 'checked_in',
        });
        if (options?.withService) {
            await getPool().query(
                `INSERT INTO appointment_services (appointment_id, service_id, price_at_booking, duration_minutes_at_booking)
                 VALUES ($1, $2, 200, 30)`,
                [id, serviceId]
            );
        }
        return id;
    };

    const getRow = async (id: string) =>
        (await getPool().query(`SELECT status, completed_at, scheduled_end FROM appointments WHERE id = $1`, [id]))
            .rows[0];

    const getLoyalty = async (id: string): Promise<number> =>
        (await getPool().query(`SELECT completed_services_count AS count FROM clients WHERE user_id = $1`, [id]))
            .rows[0].count;

    beforeAll(async () => {
        await connectDB();

        const manager = await insertManager();
        managerToken = mintToken(manager.id, 'manager', manager.email);
        shopId = await insertShop(manager.id);

        const otherManager = await insertManager();
        otherShopId = await insertShop(otherManager.id);

        const shiftId = await getSeededShiftId();
        const receptionist = await insertReceptionist(shopId, shiftId);
        receptionistToken = mintToken(receptionist.id, 'receptionist', receptionist.email);
        const foreignReceptionist = await insertReceptionist(otherShopId, shiftId);
        foreignReceptionistToken = mintToken(foreignReceptionist.id, 'receptionist', foreignReceptionist.email);

        const client = await insertUser('client');
        await getPool().query(`INSERT INTO clients (user_id) VALUES ($1)`, [client.id]);
        clientId = client.id;
        clientToken = mintToken(client.id, 'client', client.email);

        barberId = (await insertBarber(shopId)).id;
        serviceId = await insertService({ durationMinutes: 30 });
    });

    afterEach(async () => {
        await getPool().query(`DELETE FROM appointments WHERE shop_id = ANY($1::uuid[])`, [[shopId, otherShopId]]);
        await getPool().query(`UPDATE clients SET completed_services_count = 0 WHERE user_id = $1`, [clientId]);
    });

    afterAll(async () => {
        await cleanupFixtures();
        await closeDB();
    });

    test('401 sin token', async () => {
        expect((await request(app).put(`/api/appointments/${MISSING_ID}/complete`)).status).toBe(401);
    });

    test('400 con id inválido', async () => {
        expect((await complete(receptionistToken, 'no-es-uuid')).status).toBe(400);
    });

    test('404 si la cita no existe', async () => {
        expect((await complete(receptionistToken, MISSING_ID)).status).toBe(404);
    });

    test('403 para client, manager y recepción de otra sucursal; la cita no cambia', async () => {
        const id = await mk();

        expect((await complete(clientToken, id)).status).toBe(403);
        expect((await complete(managerToken, id)).status).toBe(403);
        expect((await complete(foreignReceptionistToken, id)).status).toBe(403);

        const row = await getRow(id);
        expect(row.status).toBe('checked_in');
        expect(row.completed_at).toBeNull();
    });

    test('recepción completa una cita checked_in: completed_at = ahora (no scheduled_end) y suma lealtad', async () => {
        const id = await mk({ withService: true });
        const before = Date.now();

        const res = await complete(receptionistToken, id);
        const after = Date.now();

        expect(res.status).toBe(200);
        expect(res.body.message).toBe('Appointment completed successfully');
        expect(res.body.data.id).toBe(id);
        expect(res.body.data.status).toBe('completed');
        expect(res.body.data.client.id).toBe(clientId);
        expect(res.body.data.services).toEqual([{ serviceId, priceAtBooking: 200, durationMinutesAtBooking: 30 }]);

        const completedAtMs = new Date(res.body.data.completedAt).getTime();
        // Tolerancia por la diferencia de reloj entre el proceso de pruebas y Postgres.
        expect(completedAtMs).toBeGreaterThanOrEqual(before - 5_000);
        expect(completedAtMs).toBeLessThanOrEqual(after + 5_000);

        const row = await getRow(id);
        expect(row.status).toBe('completed');
        expect(row.completed_at.getTime()).toBeLessThan(row.scheduled_end.getTime());
        expect(await getLoyalty(clientId)).toBe(1);
    });

    test('completa citas de invitados (sin cliente registrado)', async () => {
        const id = await mk({ clientId: null });

        const res = await complete(receptionistToken, id);
        expect(res.status).toBe(200);
        expect(res.body.data.status).toBe('completed');
        expect(res.body.data.client).toBeNull();
    });

    test.each<Status>(['scheduled', 'rescheduled', 'completed', 'cancelled', 'no_show'])(
        '409 si la cita está en %s y no cambia',
        async (status) => {
            const id = await mk({ status });

            const res = await complete(receptionistToken, id);
            expect(res.status).toBe(409);
            expect((await getRow(id)).status).toBe(status);
        }
    );

    test('una segunda petición sobre la misma cita responde 409 y no vuelve a sumar lealtad', async () => {
        const id = await mk();

        expect((await complete(receptionistToken, id)).status).toBe(200);
        expect((await complete(receptionistToken, id)).status).toBe(409);
        expect(await getLoyalty(clientId)).toBe(1);
    });
});
