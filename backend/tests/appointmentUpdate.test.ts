import request from 'supertest';
import express from 'express';
import router from '../src/routes/routes.js';
import connection from '../src/connection/connection.js';
import { getBusinessToday, businessWallClockToUtcMs } from '../src/utils/businessTime.js';
import { signToken } from '../src/services/jwtTokenService.js';
import { canEditAppointment, isWithinClientEditCutoff } from '../src/services/userPermissions.js';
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
    createdAppointmentIds,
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
const MS_PER_HOUR = 60 * 60 * 1000;
const MISSING_ID = '3f2b8c1e-5d4a-4e6f-9a7b-1c2d3e4f5a6b'; // UUID v4 válido que no existe

describe('canEditAppointment', () => {
    test('client solo puede editar sus propias citas, nunca las de invitados', () => {
        const appt = { shopId: SHOP, shopManagerId: B };
        expect(canEditAppointment({ id: A, role: 'client' }, { ...appt, clientId: A })).toBe(true);
        expect(canEditAppointment({ id: A, role: 'client' }, { ...appt, clientId: B })).toBe(false);
        expect(canEditAppointment({ id: A, role: 'client' }, { ...appt, clientId: null })).toBe(false);
    });

    test('receptionist solo puede editar citas de su sucursal', () => {
        const appt = { clientId: null, shopId: SHOP, shopManagerId: B };
        expect(canEditAppointment({ id: A, role: 'receptionist' }, appt, SHOP)).toBe(true);
        expect(canEditAppointment({ id: A, role: 'receptionist' }, appt, B)).toBe(false);
        expect(canEditAppointment({ id: A, role: 'receptionist' }, appt)).toBe(false);
    });

    test('manager solo puede editar citas de las sucursales que administra', () => {
        const appt = { clientId: null, shopId: SHOP };
        expect(canEditAppointment({ id: A, role: 'manager' }, { ...appt, shopManagerId: A })).toBe(true);
        expect(canEditAppointment({ id: A, role: 'manager' }, { ...appt, shopManagerId: B })).toBe(false);
    });
});

describe('isWithinClientEditCutoff', () => {
    const now = new Date('2026-10-20T12:00:00.000Z');
    const inHours = (h: number) => new Date(now.getTime() + h * MS_PER_HOUR);

    test('el cliente necesita 8 horas o más de anticipación', () => {
        const client = { id: A, role: 'client' as const };
        expect(isWithinClientEditCutoff(client, inHours(8), now)).toBe(true);
        expect(isWithinClientEditCutoff(client, inHours(7.99), now)).toBe(false);
    });

    test('recepción y gerentes no están sujetos al límite', () => {
        expect(isWithinClientEditCutoff({ id: A, role: 'receptionist' }, inHours(1), now)).toBe(true);
        expect(isWithinClientEditCutoff({ id: A, role: 'manager' }, inHours(1), now)).toBe(true);
    });
});

describe('PUT /api/appointments/:id', () => {
    let shopId: string;
    let otherShopId: string;
    let managerToken: string;
    let otherManagerToken: string;
    let receptionistToken: string;
    let foreignReceptionistToken: string;
    let barber1: string; // reprogramaciones
    let barber2: string; // reasignación destino
    let barber3: string; // sucursal ajena
    let barber4: string; // servicios
    let barber5: string; // carreras
    let barber6: string; // estados / límites
    let serviceId: string;
    let shortServiceId: string;
    let dayA: string;
    let dayB: string;
    const clients: { id: string; token: string }[] = [];

    // Hora de pared de la sucursal (dígitos literales) -> instante UTC real, igual que hace el servicio.
    const at = (day: string, time: string) =>
        new Date(businessWallClockToUtcMs(Date.parse(`${day}T${time}:00.000Z`))).toISOString();

    // Primer día que no es domingo (las sucursales cierran domingo) a partir de hoy + `offset` días.
    const openDay = (offset: number) => {
        const date = new Date(`${getBusinessToday()}T00:00:00Z`);
        date.setUTCDate(date.getUTCDate() + offset);
        if (date.getUTCDay() === 0) date.setUTCDate(date.getUTCDate() + 1);
        return date.toISOString().slice(0, 10);
    };

    const book = (token: string, barberId: string, scheduledStart: string, body: Record<string, unknown> = {}) =>
        request(app)
            .post('/api/appointments')
            .set('Authorization', `Bearer ${token}`)
            .send({ barberId, serviceIds: [serviceId], scheduledStart, ...body });

    const edit = (token: string, id: string, body: Record<string, unknown>) =>
        request(app).put(`/api/appointments/${id}`).set('Authorization', `Bearer ${token}`).send(body);

    // Cita del cliente 0 vía la API; devuelve su id.
    const bookOwn = async (barberId: string, scheduledStart: string, client = clients[0]) => {
        const res = await book(client.token, barberId, scheduledStart);
        expect(res.status).toBe(201);
        return res.body.data.id as string;
    };

    beforeAll(async () => {
        await connectDB();

        const manager = await insertManager();
        managerToken = mintToken(manager.id, 'manager', manager.email);
        shopId = await insertShop(manager.id);

        const otherManager = await insertManager();
        otherManagerToken = mintToken(otherManager.id, 'manager', otherManager.email);
        otherShopId = await insertShop(otherManager.id);

        const shiftId = await getSeededShiftId();
        const receptionist = await insertReceptionist(shopId, shiftId);
        receptionistToken = mintToken(receptionist.id, 'receptionist', receptionist.email);
        const foreignReceptionist = await insertReceptionist(otherShopId, shiftId);
        foreignReceptionistToken = mintToken(foreignReceptionist.id, 'receptionist', foreignReceptionist.email);

        for (let i = 0; i < 2; i++) {
            const client = await insertUser('client');
            await getPool().query(`INSERT INTO clients (user_id) VALUES ($1)`, [client.id]);
            clients.push({ id: client.id, token: mintToken(client.id, 'client', client.email) });
        }

        barber1 = (await insertBarber(shopId)).id;
        barber2 = (await insertBarber(shopId)).id;
        barber3 = (await insertBarber(otherShopId)).id;
        barber4 = (await insertBarber(shopId)).id;
        barber5 = (await insertBarber(shopId)).id;
        barber6 = (await insertBarber(shopId)).id;
        serviceId = await insertService({ durationMinutes: 30 });
        shortServiceId = await insertService({ durationMinutes: 15, price: 100 });

        dayA = openDay(2);
        dayB = openDay(4);
        // 12:00 - 15:00 cae dentro de ambos turnos (mañana 8-16, tarde 12-20)
    });

    afterEach(async () => {
        const result = await getPool().query(`SELECT id FROM appointments WHERE shop_id = ANY($1::uuid[])`, [
            [shopId, otherShopId],
        ]);
        createdAppointmentIds.push(...result.rows.map((r: { id: string }) => r.id));
    });

    afterAll(async () => {
        await cleanupFixtures();
        await closeDB();
    });

    test('401 sin token', async () => {
        const res = await request(app).put(`/api/appointments/${A}`).send({ notes: 'x' });
        expect(res.status).toBe(401);
    });

    test('404 si la cita no existe', async () => {
        const res = await edit(managerToken, MISSING_ID, { notes: 'x' });
        expect(res.status).toBe(404);
    });

    test('400 con id inválido, cuerpo vacío o campos no editables', async () => {
        const id = MISSING_ID;

        expect((await edit(managerToken, 'no-es-uuid', { notes: 'x' })).status).toBe(400);
        expect((await edit(managerToken, id, {})).status).toBe(400);
        expect((await edit(managerToken, id, { clientId: clients[1].id })).status).toBe(400);
        expect((await edit(managerToken, id, { guestClientName: 'Otro' })).status).toBe(400);
        expect((await edit(managerToken, id, { serviceIds: [] })).status).toBe(400);
    });

    test('client reprograma su cita a otro día: pasa a rescheduled y conserva originalScheduledStart', async () => {
        const id = await bookOwn(barber1, at(dayA, '12:00'));

        const res = await edit(clients[0].token, id, { scheduledStart: at(dayB, '12:00') });

        expect(res.status).toBe(200);
        expect(res.body.data).not.toHaveProperty('client');
        expect(res.body.data.status).toBe('rescheduled');
        expect(new Date(res.body.data.scheduledStart).toISOString()).toBe(at(dayB, '12:00'));
        expect(new Date(res.body.data.scheduledEnd).toISOString()).toBe(at(dayB, '12:30'));
        expect(new Date(res.body.data.originalScheduledStart).toISOString()).toBe(at(dayA, '12:00'));
        expect(res.body.data.rescheduledAt).not.toBeNull();
    });

    test('una cita rescheduled sigue ocupando el horario del barbero', async () => {
        // barber1 tiene la cita reprogramada del test anterior en dayB 12:00
        const res = await book(clients[1].token, barber1, at(dayB, '12:00'));
        expect(res.status).toBe(409);
    });

    test('una cita rescheduled puede volver a editarse', async () => {
        const id = await bookOwn(barber1, at(dayA, '13:00'));
        expect((await edit(clients[0].token, id, { scheduledStart: at(dayB, '13:00') })).status).toBe(200);

        const res = await edit(clients[0].token, id, { scheduledStart: at(dayA, '14:00') });
        expect(res.status).toBe(200);
        expect(res.body.data.status).toBe('rescheduled');
    });

    test('mover la cita el mismo día a un horario que se traslapa con ella misma no choca', async () => {
        const id = await bookOwn(barber2, at(dayA, '12:00'));

        const res = await edit(clients[0].token, id, { scheduledStart: at(dayA, '12:15') });

        expect(res.status).toBe(200);
        expect(new Date(res.body.data.scheduledStart).toISOString()).toBe(at(dayA, '12:15'));
    });

    test('409 si el nuevo horario ya está ocupado por otra cita', async () => {
        await bookOwn(barber2, at(dayB, '14:00'), clients[1]);
        const id = await bookOwn(barber2, at(dayA, '14:00'));

        const res = await edit(clients[0].token, id, { scheduledStart: at(dayB, '14:00') });
        expect(res.status).toBe(409);
    });

    test('409 si el horario no es uno de los ofrecidos', async () => {
        const id = await bookOwn(barber2, at(dayA, '13:30'));
        const res = await edit(clients[0].token, id, { scheduledStart: at(dayA, '13:35') });
        expect(res.status).toBe(409);
    });

    test('reasigna a otro barbero de la misma sucursal; el de otra sucursal se rechaza', async () => {
        const id = await bookOwn(barber1, at(dayA, '14:30'));

        const foreign = await edit(clients[0].token, id, { barberId: barber3 });
        expect(foreign.status).toBe(422);

        const res = await edit(clients[0].token, id, { barberId: barber5 });
        expect(res.status).toBe(200);
        expect(res.body.data.barberId).toBe(barber5);
        expect(res.body.data.status).toBe('rescheduled');
        expect(res.body.data.rescheduledAt).not.toBeNull();
    });

    test('rescheduledAt se conserva al editar solo notas y al cancelar la cita', async () => {
        const id = await bookOwn(barber1, at(dayA, '15:00'));
        const moved = await edit(clients[0].token, id, { scheduledStart: at(dayB, '15:00') });
        expect(moved.status).toBe(200);
        const rescheduledAt = moved.body.data.rescheduledAt;
        expect(rescheduledAt).not.toBeNull();

        const notesOnly = await edit(clients[0].token, id, { notes: 'Solo notas' });
        expect(notesOnly.status).toBe(200);
        expect(notesOnly.body.data.rescheduledAt).toBe(rescheduledAt);

        const cancelled = await request(app)
            .put(`/api/appointments/${id}/cancel`)
            .set('Authorization', `Bearer ${clients[0].token}`)
            .send({});
        expect(cancelled.status).toBe(200);
        expect(cancelled.body.data.status).toBe('cancelled');
        expect(cancelled.body.data.rescheduledAt).toBe(rescheduledAt);
    });

    test('con horarios en microsegundos, editar solo notas solo cambia las notas y updated_at', async () => {
        const id = await bookOwn(barber1, at(dayA, '15:30'));
        // La API guarda milisegundos; los datos insertados por SQL (p. ej. con now()) traen microsegundos.
        await getPool().query(
            `UPDATE appointments
             SET scheduled_start = scheduled_start + interval '454 microseconds',
                 scheduled_end = scheduled_end + interval '454 microseconds'
             WHERE id = $1`,
            [id]
        );
        // Como texto para no perder los microsegundos al pasar por un Date.
        const readRow = async () =>
            (
                await getPool().query(
                    `SELECT status, scheduled_start::text, scheduled_end::text, rescheduled_at, updated_at::text, notes
                     FROM appointments WHERE id = $1`,
                    [id]
                )
            ).rows[0];
        const before = await readRow();

        const res = await edit(clients[0].token, id, { notes: 'Solo notas' });

        expect(res.status).toBe(200);
        expect(res.body.data.rescheduledAt).toBeNull();
        const after = await readRow();
        expect(after).toEqual({ ...before, notes: 'Solo notas', updated_at: expect.any(String) });
        expect(after.updated_at).not.toBe(before.updated_at);

        const moved = await edit(clients[0].token, id, { scheduledStart: at(dayB, '15:30') });
        expect(moved.status).toBe(200);
        expect(moved.body.data.status).toBe('rescheduled');
        expect(moved.body.data.rescheduledAt).not.toBeNull();
    });

    test('un client no puede editar la cita de otro cliente ni la de un invitado', async () => {
        const othersId = await bookOwn(barber6, at(dayA, '12:00'), clients[1]);
        expect((await edit(clients[0].token, othersId, { notes: 'x' })).status).toBe(403);

        const guest = await book(managerToken, barber6, at(dayA, '13:00'), { guestClientName: 'Invitado' });
        expect(guest.status).toBe(201);
        expect((await edit(clients[0].token, guest.body.data.id, { notes: 'x' })).status).toBe(403);
    });

    test('recepción y gerente de otra sucursal no pueden editar la cita', async () => {
        const id = await bookOwn(barber6, at(dayA, '14:00'));

        expect((await edit(foreignReceptionistToken, id, { notes: 'x' })).status).toBe(403);
        expect((await edit(otherManagerToken, id, { notes: 'x' })).status).toBe(403);
    });

    test('recepción y gerente de la sucursal editan citas de clientes e invitados', async () => {
        const id = await bookOwn(barber6, at(dayB, '12:00'));

        const byReceptionist = await edit(receptionistToken, id, { scheduledStart: at(dayB, '12:30') });
        expect(byReceptionist.status).toBe(200);
        expect(byReceptionist.body.data.client.id).toBe(clients[0].id);

        const guest = await book(receptionistToken, barber6, at(dayB, '13:00'), { guestClientName: 'Invitado' });
        const byManager = await edit(managerToken, guest.body.data.id, { scheduledStart: at(dayB, '13:30') });
        expect(byManager.status).toBe(200);
        expect(byManager.body.data.guestClientName).toBe('Invitado');
        expect(byManager.body.data.isRegisteredClient).toBe(false);
    });

    test('con menos de 8 horas el client no puede editar pero el personal sí', async () => {
        const start = new Date(Date.now() + 2 * MS_PER_HOUR);
        const end = new Date(start.getTime() + 30 * 60_000);
        const id = await insertAppointment(shopId, barber6, start, end, { clientId: clients[0].id });

        expect((await edit(clients[0].token, id, { notes: 'x' })).status).toBe(403);

        const byReceptionist = await edit(receptionistToken, id, { notes: 'desde recepción' });
        expect(byReceptionist.status).toBe(200);
        expect((await edit(managerToken, id, { notes: 'desde gerencia' })).status).toBe(200);
    });

    test('409 si la cita ya no está scheduled / rescheduled o ya empezó', async () => {
        const future = (hours: number) => new Date(Date.now() + hours * MS_PER_HOUR);
        const mk = (status: 'checked_in' | 'completed' | 'cancelled' | 'no_show', start = future(20)) =>
            insertAppointment(shopId, barber6, start, new Date(start.getTime() + 30 * 60_000), {
                clientId: clients[0].id,
                status,
            });

        for (const status of ['checked_in', 'completed', 'cancelled', 'no_show'] as const) {
            const res = await edit(managerToken, await mk(status), { notes: 'x' });
            expect(res.status).toBe(409);
        }

        const started = await insertAppointment(shopId, barber6, future(-1), future(-0.5), {
            clientId: clients[0].id,
        });
        expect((await edit(managerToken, started, { notes: 'x' })).status).toBe(409);
    });

    test('editar solo las notas conserva el estado; null las borra', async () => {
        const id = await bookOwn(barber4, at(dayA, '12:00'));

        const set = await edit(clients[0].token, id, { notes: '  sin barba  ' });
        expect(set.status).toBe(200);
        expect(set.body.data.notes).toBe('sin barba');
        expect(set.body.data.status).toBe('scheduled');
        expect(new Date(set.body.data.scheduledStart).toISOString()).toBe(at(dayA, '12:00'));

        const cleared = await edit(clients[0].token, id, { notes: null });
        expect(cleared.status).toBe(200);
        expect(cleared.body.data.notes).toBeNull();
    });

    test('cambiar servicios recalcula el fin, conserva el snapshot de los que se quedan y no cambia el estado', async () => {
        const id = await bookOwn(barber4, at(dayA, '13:00'));
        // El precio del catálogo cambia después de agendar: el servicio que se conserva mantiene el original.
        await getPool().query(`UPDATE services SET price = 999 WHERE id = $1`, [serviceId]);

        const res = await edit(clients[0].token, id, { serviceIds: [serviceId, shortServiceId] });

        expect(res.status).toBe(200);
        expect(res.body.data.status).toBe('scheduled');
        expect(res.body.data.rescheduledAt).toBeNull();
        expect(new Date(res.body.data.scheduledEnd).toISOString()).toBe(at(dayA, '13:45'));
        expect(res.body.data.services).toHaveLength(2);
        expect(res.body.data.services).toEqual(
            expect.arrayContaining([
                { serviceId, priceAtBooking: 200, durationMinutesAtBooking: 30 },
                { serviceId: shortServiceId, priceAtBooking: 100, durationMinutesAtBooking: 15 },
            ])
        );

        const removed = await edit(clients[0].token, id, { serviceIds: [shortServiceId] });
        expect(removed.status).toBe(200);
        expect(removed.body.data.services).toEqual([
            { serviceId: shortServiceId, priceAtBooking: 100, durationMinutesAtBooking: 15 },
        ]);
        expect(new Date(removed.body.data.scheduledEnd).toISOString()).toBe(at(dayA, '13:15'));
    });

    test('409 si servicios más largos chocan con la siguiente cita del mismo barbero', async () => {
        const id = await bookOwn(barber4, at(dayB, '12:00'));
        await bookOwn(barber4, at(dayB, '12:30'), clients[1]);

        const res = await edit(clients[0].token, id, { serviceIds: [serviceId, shortServiceId] });
        expect(res.status).toBe(409);
    });

    test('422 si el nuevo horario queda a más de 30 días de la fecha en que se agendó', async () => {
        const id = await bookOwn(barber4, at(dayA, '14:00'));
        await getPool().query(`UPDATE appointments SET created_at = now() - interval '40 days' WHERE id = $1`, [id]);

        const res = await edit(clients[0].token, id, { scheduledStart: at(dayB, '14:00') });
        expect(res.status).toBe(422);
    });

    test('una edición y una reserva simultáneas por el mismo horario: solo una gana', async () => {
        const id = await bookOwn(barber5, at(dayA, '12:00'));

        const responses = await Promise.all([
            edit(clients[0].token, id, { scheduledStart: at(dayB, '14:00') }),
            book(clients[1].token, barber5, at(dayB, '14:00')),
        ]);

        const statuses = responses.map((r) => r.status).sort();
        expect(statuses[1]).toBe(409);
        expect([200, 201]).toContain(statuses[0]);
        const count = await getPool().query(
            `SELECT count(*)::int AS n FROM appointments
             WHERE barber_id = $1 AND scheduled_start = $2 AND status IN ('scheduled', 'rescheduled')`,
            [barber5, at(dayB, '14:00')]
        );
        expect(count.rows[0].n).toBe(1);
    });

    test('ISS-05: permite consultar disponibilidad, reprogramar y editar servicios conservando un servicio desactivado', async () => {
        const inactiveServiceId = await insertService({ durationMinutes: 30, price: 250 });
        const foreignInactiveServiceId = await insertService({ durationMinutes: 15, price: 90 });

        // Se agenda la cita mientras ambos servicios están activos en un horario libre (15:00).
        const createRes = await request(app)
            .post('/api/appointments')
            .set('Authorization', `Bearer ${clients[0].token}`)
            .send({
                barberId: barber1,
                serviceIds: [inactiveServiceId],
                scheduledStart: at(dayA, '15:00'),
            });
        expect(createRes.status).toBe(201);
        const apptId = createRes.body.data.id as string;

        // Se desactivan los servicios en el catálogo después de agendar.
        await getPool().query(`UPDATE services SET is_active = false WHERE id = ANY($1::uuid[])`, [
            [inactiveServiceId, foreignInactiveServiceId],
        ]);

        // 1. La consulta de disponibilidad con excludeAppointmentId responde 200 (y sin excludeAppointmentId falla con 404).
        const availWithoutExclude = await request(app)
            .get(`/api/shops/${shopId}/availability`)
            .query({ date: dayB, serviceIds: inactiveServiceId });
        expect(availWithoutExclude.status).toBe(404);

        const availWithExclude = await request(app)
            .get(`/api/shops/${shopId}/availability`)
            .set('Authorization', `Bearer ${clients[0].token}`)
            .query({ date: dayB, serviceIds: inactiveServiceId, excludeAppointmentId: apptId });
        expect(availWithExclude.status).toBe(200);

        // 2. Reprogramar fecha/hora y barbero manteniendo el servicio desactivado funciona y conserva el snapshot.
        const rescheduleRes = await edit(clients[0].token, apptId, {
            barberId: barber5,
            scheduledStart: at(dayB, '15:00'),
        });
        expect(rescheduleRes.status).toBe(200);
        expect(rescheduleRes.body.data.status).toBe('rescheduled');
        expect(rescheduleRes.body.data.services).toEqual([
            { serviceId: inactiveServiceId, priceAtBooking: 250, durationMinutesAtBooking: 30 },
        ]);

        // 3. Modificar la lista agregando un servicio activo mientras se conserva el inactivo funciona.
        const addActiveRes = await edit(clients[0].token, apptId, {
            serviceIds: [inactiveServiceId, shortServiceId],
        });
        expect(addActiveRes.status).toBe(200);
        expect(new Date(addActiveRes.body.data.scheduledEnd).toISOString()).toBe(at(dayB, '15:45'));
        expect(addActiveRes.body.data.services).toEqual(
            expect.arrayContaining([
                { serviceId: inactiveServiceId, priceAtBooking: 250, durationMinutesAtBooking: 30 },
                { serviceId: shortServiceId, priceAtBooking: 100, durationMinutesAtBooking: 15 },
            ])
        );

        // 4. Intentar agregar un servicio inactivo que NO pertenecía a la cita sigue fallando con 404.
        const addForeignInactiveRes = await edit(clients[0].token, apptId, {
            serviceIds: [inactiveServiceId, foreignInactiveServiceId],
        });
        expect(addForeignInactiveRes.status).toBe(404);
    });

    test('ISS-04: permite editar notas, servicios y horario conservando un barbero que dejó de aceptar reservas, pero impide reasignar a otro que no acepta', async () => {
        const pausedBarber = (await insertBarber(shopId, { firstName: 'Pausado', lastName: 'Original' })).id;
        const otherPausedBarber = (await insertBarber(shopId)).id;

        const apptId = await bookOwn(pausedBarber, at(dayA, '15:00'));

        // Ambos barberos dejan de aceptar nuevas reservas después de agendarse la cita.
        await getPool().query(`UPDATE barbers SET is_accepting_bookings = false WHERE id = ANY($1::uuid[])`, [
            [pausedBarber, otherPausedBarber],
        ]);

        // 1. Editar solo notas conservando al barbero original funciona (200).
        const editNotes = await edit(receptionistToken, apptId, { notes: 'Nota con barbero pausado' });
        expect(editNotes.status).toBe(200);
        expect(editNotes.body.data.barberId).toBe(pausedBarber);
        expect(editNotes.body.data.notes).toBe('Nota con barbero pausado');
        expect(editNotes.body.data.barber).toEqual({ id: pausedBarber, firstName: 'Pausado', lastName: 'Original' });

        // 2. Reprogramar horario y agregar servicio conservando al barbero original funciona (200).
        const editScheduleAndServices = await edit(receptionistToken, apptId, {
            barberId: pausedBarber,
            scheduledStart: at(dayB, '15:00'),
            serviceIds: [serviceId, shortServiceId],
        });
        expect(editScheduleAndServices.status).toBe(200);
        expect(editScheduleAndServices.body.data.status).toBe('rescheduled');
        expect(new Date(editScheduleAndServices.body.data.scheduledStart).toISOString()).toBe(at(dayB, '15:00'));
        expect(new Date(editScheduleAndServices.body.data.scheduledEnd).toISOString()).toBe(at(dayB, '15:45'));

        // 3. Reasignar a otro barbero que tampoco acepta reservas se rechaza con 422.
        const reassignToOtherPaused = await edit(receptionistToken, apptId, { barberId: otherPausedBarber });
        expect(reassignToOtherPaused.status).toBe(422);

        // 4. Reasignar a un barbero que sí acepta reservas funciona (200).
        const reassignToActive = await edit(receptionistToken, apptId, { barberId: barber2 });
        expect(reassignToActive.status).toBe(200);
        expect(reassignToActive.body.data.barberId).toBe(barber2);
        expect(reassignToActive.body.data.barber.id).toBe(barber2);
    });

    test('ISS-10: un servicio sin cita bloquea cambios de fecha u hora, pero permite editar notas, servicios y barbero en su mismo horario', async () => {
        const walkInBarber = (await insertBarber(shopId)).id;
        const otherWalkInBarber = (await insertBarber(shopId)).id;
        // Se inserta por SQL en un día abierto y dentro del turno, así no depende de cuándo corra la prueba.
        const start = at(dayA, '12:00');
        const walkInId = await insertAppointment(shopId, walkInBarber, start, at(dayA, '12:30'), { isWalkIn: true });
        await getPool().query(
            `INSERT INTO appointment_services (appointment_id, service_id, price_at_booking, duration_minutes_at_booking)
             VALUES ($1, $2, 200, 30)`,
            [walkInId, serviceId]
        );

        // 1. Intentar mover el walk-in a otra fecha se rechaza con 422.
        const moveDay = await edit(receptionistToken, walkInId, { scheduledStart: at(dayB, '12:00') });
        expect(moveDay.status).toBe(422);

        // 2. Intentar cambiar la hora el mismo día también se rechaza con 422.
        const moveTime = await edit(receptionistToken, walkInId, { scheduledStart: at(dayA, '12:15') });
        expect(moveTime.status).toBe(422);

        // 3. Reenviar la hora actual no es un cambio: con notas conserva el estado.
        const sameStartNotes = await edit(receptionistToken, walkInId, { scheduledStart: start, notes: 'Misma hora' });
        expect(sameStartNotes.status).toBe(200);
        expect(sameStartNotes.body.data.status).toBe('scheduled');
        expect(sameStartNotes.body.data.notes).toBe('Misma hora');

        // 4. La hora actual junto con otro barbero (así lo envía la app móvil) también se acepta.
        const sameStartBarber = await edit(receptionistToken, walkInId, {
            scheduledStart: start,
            barberId: otherWalkInBarber,
        });
        expect(sameStartBarber.status).toBe(200);
        expect(sameStartBarber.body.data.status).toBe('rescheduled');
        expect(sameStartBarber.body.data.barberId).toBe(otherWalkInBarber);

        // 5. Editar notas, agregar servicio y cambiar de barbero sin enviar la hora funciona y mantiene isWalkIn = true.
        const editAllowed = await edit(receptionistToken, walkInId, {
            barberId: walkInBarber,
            serviceIds: [serviceId, shortServiceId],
            notes: 'Walk-in actualizado',
        });
        expect(editAllowed.status).toBe(200);
        expect(editAllowed.body.data.isWalkIn).toBe(true);
        expect(editAllowed.body.data.barberId).toBe(walkInBarber);
        expect(editAllowed.body.data.notes).toBe('Walk-in actualizado');
        expect(new Date(editAllowed.body.data.scheduledStart).toISOString()).toBe(start);
        expect(new Date(editAllowed.body.data.scheduledEnd).toISOString()).toBe(at(dayA, '12:45'));
    });
});