import { Router } from 'express';
import { login, register, verifyToken } from '../controllers/authController.js';

const router = Router();

/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     summary: Inicia sesión de un usuario
 *     tags: [Auth]
 *     description: Valida las credenciales y, de ser correctas, retorna los datos del usuario junto con un token JWT.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, password]
 *             properties:
 *               email: { type: string, format: email, example: cliente@mrbarber.com }
 *               password: { type: string, example: password123 }
 *     responses:
 *       200:
 *         description: Éxito. `data` contiene el usuario autenticado y el token JWT.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: object
 *                   properties:
 *                     user:
 *                       type: object
 *                       properties:
 *                         id: { type: string, format: uuid }
 *                         role: { type: string, enum: [client, manager, receptionist] }
 *                         email: { type: string, format: email }
 *                         phone: { type: string, nullable: true }
 *                         firstName: { type: string }
 *                         lastName: { type: string }
 *                         createdAt: { type: string, format: date-time }
 *                         updatedAt: { type: string, format: date-time }
 *                         profile:
 *                           type: object
 *                           description: Datos específicos del rol del usuario (forma variable según `role`). userId se omite por ser redundante con `id`. Los barberos no tienen cuenta de usuario ni token propio, así que nunca aparecen aquí.
 *                           oneOf:
 *                             - type: object
 *                               title: ManagerProfile
 *                               properties:
 *                                 title: { type: string, nullable: true }
 *                             - type: object
 *                               title: ReceptionistProfile
 *                               properties:
 *                                 shopId: { type: string, format: uuid }
 *                                 shiftId: { type: string, format: uuid }
 *                             - type: object
 *                               title: ClientProfile
 *                               properties:
 *                                 facialStructureType: { type: string, nullable: true, enum: [oval, triangle, heart, round, diamond, square, rectangle] }
 *                                 completedServicesCount: { type: integer }
 *                     token: { type: string, example: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9... }
 *                 message: { type: string, example: Inicio de sesión exitoso }
 *                 error: { type: array, items: { type: string }, nullable: true, example: null }
 *       400:
 *         description: Error de validación de los datos enviados.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data: { nullable: true, example: null }
 *                 message: { type: string, example: Error de validación }
 *                 error: { type: array, items: { type: string }, example: ["Invalid email"] }
 *       404:
 *         description: Usuario no encontrado o credenciales inválidas.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data: { nullable: true, example: null }
 *                 message: { type: string, example: User not found or invalid credentials }
 *                 error: { nullable: true, example: null }
 *       500:
 *         description: Error interno del servidor.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data: { nullable: true, example: null }
 *                 message: { type: string, example: Internal server error }
 *                 error: { type: array, items: { type: string }, example: ["detalle del error"] }
 */
router.post('/auth/login', login);

/**
 * @swagger
 * /api/auth/register:
 *   post:
 *     summary: Registra un nuevo usuario
 *     tags: [Auth]
 *     description: Crea un cliente nuevo, cifra su contraseña y retorna sus datos junto con un token JWT para iniciar sesión automáticamente.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [firstName, lastName, email, password]
 *             properties:
 *               firstName: { type: string, example: Juan }
 *               lastName: { type: string, example: Pérez }
 *               phone: { type: string, example: "3312345678" }
 *               email: { type: string, format: email, example: cliente@mrbarber.com }
 *               password: { type: string, minLength: 8, description: Al menos 8 caracteres, una mayúscula y un número, example: Password123 }
 *               birthDate: { type: string, example: 2000-12-01 }
 *               gender: { type: string, example: male }
 *     responses:
 *       201:
 *         description: Éxito. `data` contiene el usuario creado y el token JWT.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: object
 *                   properties:
 *                     user:
 *                       type: object
 *                       properties:
 *                         id: { type: string, format: uuid }
 *                         role: { type: string, enum: [client, manager, receptionist] }
 *                         email: { type: string, format: email }
 *                         phone: { type: string, nullable: true }
 *                         firstName: { type: string }
 *                         lastName: { type: string }
 *                         birthDate: { type: string }
 *                         gender: { type: string }
 *                         createdAt: { type: string, format: date-time }
 *                         updatedAt: { type: string, format: date-time }
 *                         profile:
 *                           type: object
 *                           description: Perfil de cliente recién creado (el registro siempre crea un cliente).
 *                           properties:
 *                             facialStructureType: { type: string, nullable: true, enum: [oval, triangle, heart, round, diamond, square, rectangle] }
 *                             completedServicesCount: { type: integer, example: 0 }
 *                     token: { type: string, example: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9... }
 *                 message: { type: string, example: Usuario registrado correctamente }
 *                 error: { type: array, items: { type: string }, nullable: true, example: null }
 *       400:
 *         description: Error de validación de los datos enviados.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data: { nullable: true, example: null }
 *                 message: { type: string, example: Error de validación }
 *                 error: { type: array, items: { type: string }, example: ["Invalid email"] }
 *       409:
 *         description: El correo electrónico ya está registrado.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data: { nullable: true, example: null }
 *                 message: { type: string, example: Email is already registered }
 *                 error: { nullable: true, example: null }
 *       500:
 *         description: Error interno del servidor.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data: { nullable: true, example: null }
 *                 message: { type: string, example: Internal server error }
 *                 error: { type: array, items: { type: string }, example: ["detalle del error"] }
 */
router.post('/auth/register', register);

/**
 * @swagger
 * /api/auth/verify-token:
 *   post:
 *     summary: Verifica un token JWT
 *     tags: [Auth]
 *     description: Comprueba que el token JWT tenga una firma válida y no haya expirado.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [token]
 *             properties:
 *               token:
 *                 type: string
 *                 description: Token JWT que se desea verificar.
 *                 example: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
 *     responses:
 *       200:
 *         description: El token es válido.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data: { nullable: true, example: null }
 *                 message: { type: string, example: Token is valid }
 *                 error: { nullable: true, example: null }
 *       400:
 *         description: El cuerpo de la petición no contiene un token JWT válido.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data: { nullable: true, example: null }
 *                 message: { type: string, example: Validation error }
 *                 error:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       field: { type: string, example: token }
 *                       detail: { type: string, example: Invalid input. Expected JWT }
 *       401:
 *         description: El token es inválido o ha expirado.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data: { nullable: true, example: null }
 *                 message: { type: string, example: Invalid or expired token }
 *                 error: { nullable: true, example: null }
 *       500:
 *         description: Error interno del servidor.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data: { nullable: true, example: null }
 *                 message: { type: string, example: An unexpected error occurred }
 *                 error: { type: array, items: { type: string } }
 */
router.post('/auth/verify-token', verifyToken);

export default router;
