# Manual de Usuario — Plataforma Web Mr. Barber

> **Versión del documento:** 0.2 (borrador en desarrollo)
> **Última actualización:** 30 de noviembre de 2026
> **Dirigido a:** clientes, recepcionistas y gerentes/asistentes de la barbería

---

## Índice

1. [Descripción general del sistema](#1-descripción-general-del-sistema)
   - 1.1 [Objetivo del sistema](#11-objetivo-del-sistema)
   - 1.2 [Alcance y funcionalidades principales](#12-alcance-y-funcionalidades-principales)
   - 1.3 [Perfiles de usuario](#13-perfiles-de-usuario)
2. [Requisitos de acceso](#2-requisitos-de-acceso)
   - 2.1 [Navegador web compatible](#21-navegador-web-compatible)
   - 2.2 [Conexión a internet](#22-conexión-a-internet)
   - 2.3 [Credenciales de acceso](#23-credenciales-de-acceso)
3. [Acceso al sistema](#3-acceso-al-sistema)
   - 3.1 [Ingreso a la plataforma](#31-ingreso-a-la-plataforma)
   - 3.2 [Registro de un cliente nuevo](#32-registro-de-un-cliente-nuevo)
   - 3.3 [Proceso de inicio de sesión](#33-proceso-de-inicio-de-sesión)
   - 3.4 [Expiración de la sesión](#34-expiración-de-la-sesión)
   - 3.5 [Cierre de sesión](#35-cierre-de-sesión)
   - 3.6 [Recuperación de contraseña](#36-recuperación-de-contraseña)
4. [Descripción de funcionalidades](#4-descripción-de-funcionalidades)
   - 4.1 [Panorama y matriz de funcionalidades por perfil](#41-panorama-y-matriz-de-funcionalidades-por-perfil)
   - 4.2 [Manejo de catálogos](#42-manejo-de-catálogos)
   - 4.3 [Gestión de citas](#43-gestión-de-citas)
     - 4.3.1 [Programación de citas](#431-programación-de-citas)
     - 4.3.2 [Consulta, edición, reprogramación y cancelación](#432-consulta-edición-reprogramación-y-cancelación)
     - 4.3.3 [Estado y progreso de la cita](#433-estado-y-progreso-de-la-cita)
   - 4.4 [Recordatorios automáticos](#44-recordatorios-automáticos)
   - 4.5 [Historial del cliente](#45-historial-del-cliente)
   - 4.6 [Recomendación personalizada de cortes](#46-recomendación-personalizada-de-cortes)
   - 4.7 [Programa de fidelidad](#47-programa-de-fidelidad)
   - 4.8 [Generación de reportes administrativos](#48-generación-de-reportes-administrativos)
   - 4.9 [Funcionalidades en desarrollo](#49-funcionalidades-en-desarrollo)
5. [Instrucciones de uso](#5-instrucciones-de-uso)
   - 5.1 [Navegación general](#51-navegación-general)
   - 5.2 [Citas](#52-citas)
     - 5.2.1 [Agendar una cita (cliente)](#521-agendar-una-cita-cliente)
     - 5.2.2 [Agendar una cita (personal)](#522-agendar-una-cita-personal)
     - 5.2.3 [Consultar y filtrar citas](#523-consultar-y-filtrar-citas)
     - 5.2.4 [Editar o reprogramar una cita](#524-editar-o-reprogramar-una-cita)
     - 5.2.5 [Cancelar una cita](#525-cancelar-una-cita)
     - 5.2.6 [Registrar la llegada del cliente (check-in)](#526-registrar-la-llegada-del-cliente-check-in)
     - 5.2.7 [Registrar un servicio sin cita](#527-registrar-un-servicio-sin-cita)
     - 5.2.8 [Seguimiento de estados](#528-seguimiento-de-estados)
   - 5.3 [Obtener una recomendación de corte](#53-obtener-una-recomendación-de-corte)
   - 5.4 [Recordatorios](#54-recordatorios)
   - 5.5 [Mi perfil](#55-mi-perfil)
   - 5.6 [Historial del cliente](#56-historial-del-cliente)
   - 5.7 [Programa de fidelidad](#57-programa-de-fidelidad)
   - 5.8 [Generación de reportes administrativos](#58-generación-de-reportes-administrativos)
6. [Administración de catálogos](#6-administración-de-catálogos)
   - 6.1 [Conceptos generales](#61-conceptos-generales)
   - 6.2 [Sucursales](#62-sucursales)
   - 6.3 [Turnos](#63-turnos)
   - 6.4 [Categorías de servicios](#64-categorías-de-servicios)
   - 6.5 [Servicios](#65-servicios)
   - 6.6 [Personal](#66-personal)
   - 6.7 [Clientes](#67-clientes)
   - 6.8 [Categorías de insumos](#68-categorías-de-insumos)
   - 6.9 [Insumos](#69-insumos)
   - 6.10 [Estilos y cortes](#610-estilos-y-cortes)
7. [Soporte técnico](#7-soporte-técnico)
   - 7.1 [Antes de contactar a soporte](#71-antes-de-contactar-a-soporte)
   - 7.2 [Cuentas y contraseñas](#72-cuentas-y-contraseñas)
   - 7.3 [Otras situaciones que atiende soporte](#73-otras-situaciones-que-atiende-soporte)
   - 7.4 [Cómo reportar un problema](#74-cómo-reportar-un-problema)
- [Anexo A. Glosario](#anexo-a-glosario)
- [Anexo B. Resumen de reglas de negocio](#anexo-b-resumen-de-reglas-de-negocio)

---

## 1. Descripción general del sistema

### 1.1 Objetivo del sistema

La plataforma web de Mr. Barber es una aplicación diseñada para **gestionar de forma digital las citas** de una barbería con varias sucursales. Su objetivo es que:

- Los **clientes** puedan reservar, consultar, modificar y cancelar sus citas sin necesidad de llamar o acudir al local, y reciban sugerencias de cortes de cabello acordes a su rostro.
- El **personal de la barbería** (recepcionistas y gerentes) administre las citas diarias, la agenda de los barberos, el catálogo de servicios y el inventario de insumos desde un solo lugar.
- La barbería **reduzca ausencias y empalmes de horario**, ya que el sistema calcula la disponibilidad de cada barbero y evita que dos citas se traslapen.

> **Nota:** el sistema no procesa pagos. El pago de los servicios se realiza siempre de forma presencial en la barbería.

### 1.2 Alcance y funcionalidades principales

La plataforma web atiende a todos los perfiles de usuario; cada uno ve únicamente las opciones que corresponden a su rol. Las funcionalidades principales son:

| Área | Funcionalidad | Descripción |
|---|---|---|
| **Citas** | Reservación de citas | Se elige sucursal, barbero, uno o más servicios y un horario disponible. La duración de la cita es la suma de la duración de los servicios elegidos. |
| | Consulta de citas | Listado y detalle de citas, según el alcance de cada rol. |
| | Edición y reprogramación | Cambio de fecha y hora, barbero, servicios y notas. |
| | Cancelación | Cancelación de citas futuras, con motivo opcional. |
| | Clientes no registrados | El personal puede agendar citas a nombre de un cliente sin cuenta (solo se registra su nombre). |
| **Recomendación de cortes** | Sugerencia por fotografía | El cliente sube una fotografía de su rostro y el sistema sugiere cortes de cabello adecuados a su estructura facial. Es una guía de apoyo: no limita lo que el cliente puede reservar. |
| **Programa de lealtad** | Servicio gratis | Al completar 6 citas, se otorga un servicio gratis al agendar la próxima cita. El conteo es global (válido en cualquier sucursal) y solo aplica a clientes registrados. |
| **Catálogos** | Servicios y categorías | Catálogo de servicios compartido por todas las sucursales (alta, consulta, modificación y eliminación). |
| | Sucursales y turnos | Administración de sucursales y de los turnos de trabajo del personal. |
| | Personal | Alta y administración de barberos y recepcionistas. |
| | Clientes | Consulta y administración de clientes por parte del personal. |
| **Inventario** | Insumos por sucursal | Catálogo de los insumos internos de cada sucursal (tijeras, shampoo, etc.), organizados por categoría. El control de existencias aún no está disponible. |
| **Reportes** | Desempeño de barberos | El gerente consulta, por sucursal y periodo, las citas y los servicios agendados y finalizados de cada barbero. |
| **Cuenta** | Perfil | Consulta y edición de datos personales, y eliminación de la cuenta. |

**Reglas de operación que conviene conocer desde el inicio**

- La barbería opera de **lunes a sábado**; los domingos permanece cerrada.
- Los horarios de cita se ofrecen en intervalos de **15 minutos**, dentro del turno del barbero (por defecto, turno matutino de 8:00 a 16:00 o vespertino de 12:00 a 20:00).
- Un barbero atiende **una sola cita a la vez**.
- Las citas pueden agendarse con hasta **30 días de anticipación**.
- Los **clientes** solo pueden editar o cancelar una cita si faltan **8 horas o más** para la hora agendada. Esta restricción no aplica al personal.
- Solo las citas futuras con estado *programada* o *reprogramada* pueden editarse o cancelarse.
- Si una cita cancelada incluía un corte gratis del programa de lealtad, el cliente **conserva** el beneficio; este solo se pierde si la cita se marca como *no se presentó*.

**Fuera del alcance actual** (funciones aún no disponibles o en desarrollo): entrada y salida de insumos.

### 1.3 Perfiles de usuario

| Perfil | Qué puede hacer |
|---|---|
| **Cliente** | Reservar, consultar, editar y cancelar sus propias citas; obtener recomendaciones de cortes; consultar su avance en el programa de lealtad; administrar su perfil. |
| **Recepcionista** | Gestionar las citas **de su sucursal** (agendar, editar, cancelar, registrar la llegada del cliente); administrar clientes, insumos y categorías de insumos (crear, consultar, actualizar y eliminar); consultar servicios y categorías de servicios (sin modificarlos). No tiene acceso a la administración de sucursales ni de turnos; la sucursal la ve de forma informativa en los registros de citas. |
| **Gerente / Asistente** | Gestionar las citas de **todas las sucursales a su cargo**; administrar el catálogo de servicios, sucursales, turnos, personal (barberos y recepcionistas), inventario de insumos y estilos de corte; generar reportes de desempeño de los barberos de sus sucursales. Cada sucursal tiene un único gerente, pero un gerente puede supervisar varias sucursales. |

> **Los barberos no son usuarios del sistema.** No tienen cuenta ni acceso: su agenda la administra el gerente de su sucursal y sus citas las gestionan recepcionistas y gerentes.

---

## 2. Requisitos de acceso

### 2.1 Navegador web compatible

La plataforma es una aplicación web que se utiliza directamente desde el navegador; **no requiere instalar ningún programa**. Se recomienda usar la versión más reciente de alguno de los siguientes navegadores:

| Navegador | Versión mínima recomendada |
|---|---|
| Google Chrome | 111 o superior |
| Microsoft Edge | 111 o superior |
| Mozilla Firefox | 114 o superior |
| Safari (macOS / iOS) | 16.4 o superior |

Consideraciones adicionales:

- Debe estar habilitado **JavaScript**.
- Debe permitirse el **almacenamiento local** del navegador (`localStorage`): el sistema lo usa para conservar la sesión iniciada. En modo incógnito o con el almacenamiento bloqueado, la sesión se perderá al cerrar la ventana o podría no iniciarse correctamente.
- La plataforma tiene diseño adaptable, por lo que puede usarse en computadora, tableta o teléfono. Para tareas administrativas (gerentes y recepcionistas) se recomienda una **computadora de escritorio o portátil**.
- Para la función de recomendación de cortes, el navegador debe permitir **seleccionar un archivo de imagen** del dispositivo (formato JPG, PNG o WEBP, hasta **5 MB**).
- No se admite Internet Explorer.

> **Aplicación móvil:** existe además una aplicación para Android dirigida únicamente a clientes (inicio de sesión, inicio y perfil). Las funciones de recepcionistas y gerentes **solo están disponibles en la plataforma web**. Este manual cubre exclusivamente la plataforma web.

### 2.2 Conexión a internet

- Se requiere una **conexión a internet activa y estable** durante todo el uso del sistema; no existe modo sin conexión.
- Una conexión de banda ancha o datos móviles 4G/5G es suficiente para la mayoría de las operaciones. Para subir la fotografía de la recomendación de cortes (hasta 5 MB) se sugiere una conexión estable, ya que el enlace de subida **expira a los 2 minutos**.
- Si la conexión se interrumpe durante una operación (por ejemplo, al confirmar una reserva), verifique en *Mis citas* si la operación se registró antes de intentarla de nuevo.

**Dirección de acceso**

La plataforma se encuentra disponible en: **https://barberia.erickdh.com**

### 2.3 Credenciales de acceso

Para iniciar sesión se necesitan un **correo electrónico** y una **contraseña**. La forma de obtenerlas depende del perfil:

| Perfil | Cómo se obtiene la cuenta |
|---|---|
| **Cliente** | Mediante **registro propio** en la pantalla *Registrarse* (disponible desde la página principal y desde la pantalla de inicio de sesión). Todo registro público crea una cuenta de cliente. |
| **Recepcionista** | La cuenta es **creada por un gerente** de la sucursal. No existe registro público para este perfil. |
| **Gerente / Asistente** | La cuenta es **provisionada por el personal administrador** del sistema. No existe registro público para este perfil. |

**Datos solicitados en el registro de un cliente**

| Campo | ¿Obligatorio? | Reglas |
|---|---|---|
| Nombres | Sí | Mínimo 2 caracteres. |
| Apellidos | Sí | Mínimo 2 caracteres. |
| Teléfono | No | Solo números (por ejemplo, `6671234567`). |
| Fecha de nacimiento | Sí | Fecha válida. |
| Correo electrónico | Sí | Formato válido (`correo@ejemplo.com`); debe ser único en el sistema. |
| Contraseña | Sí | Mínimo 6 caracteres. |
| Confirmar contraseña | Sí | Debe coincidir con la contraseña. |

**Reglas y cuidados sobre las credenciales**

- Cada correo electrónico y cada número de teléfono pueden estar asociados a **una sola cuenta**; si ya existe, el sistema rechazará el registro.
- La sesión iniciada tiene una **duración de 24 horas**. Transcurrido ese tiempo, el sistema solicitará iniciar sesión nuevamente.
- La contraseña es personal e intransferible. No la comparta ni la deje guardada en equipos de uso público.
- Si olvida sus credenciales o necesita una cuenta de personal, consulte la sección [7. Soporte técnico](#7-soporte-técnico) de este manual.

---

## 3. Acceso al sistema

### 3.1 Ingreso a la plataforma

1. Abra su navegador y escriba la dirección **https://barberia.erickdh.com**.
2. Se mostrará la **página principal** de Mr. Barber, con información del negocio y de sus servicios.
3. Presione el botón **Comenzar** (en la barra superior; en teléfonos y tabletas, primero abra el menú ☰). También encontrará accesos equivalentes en otras partes de la página principal.
4. El sistema lo llevará a la pantalla de **inicio de sesión**.

> Si ya había iniciado sesión anteriormente y la sesión sigue vigente, el sistema lo llevará directamente a su pantalla de inicio sin pedirle sus credenciales de nuevo.

### 3.2 Registro de un cliente nuevo

Solo los **clientes** pueden crear su cuenta por sí mismos. Las cuentas de recepcionistas y gerentes las crea el personal autorizado (ver sección 2.3).

1. En la pantalla de inicio de sesión, presione **Regístrate** (debajo del botón *Iniciar Sesión*).
2. Complete el formulario. Los campos marcados con asterisco (`*`) son obligatorios:

   | Campo | Ejemplo |
   |---|---|
   | Nombres * | Juan Diego |
   | Apellidos * | Perez Soto |
   | Teléfono *(opcional)* | 6671234567 |
   | Fecha de nacimiento * | Fecha en el formato indicado en el campo |
   | Correo electrónico * | correo@ejemplo.com |
   | Contraseña * | Mínimo 6 caracteres |
   | Confirmar contraseña * | Repita exactamente la contraseña |

3. Presione el botón de registro para enviar el formulario.
4. Si los datos son correctos, la cuenta se crea y **el sistema inicia sesión automáticamente**: no es necesario volver a escribir sus credenciales. Será dirigido a su pantalla de inicio de cliente.

Si algún dato no cumple las reglas, el sistema mostrará un mensaje en rojo debajo del campo correspondiente o sobre el botón (por ejemplo, *Este correo ya está registrado*). Corrija el dato señalado y vuelva a enviar el formulario.

### 3.3 Proceso de inicio de sesión

Este procedimiento es el mismo para clientes, recepcionistas y gerentes.

1. Ingrese a **https://barberia.erickdh.com/login** (o llegue a ella con el botón *Comenzar*). Verá el título **Bienvenido** y el texto *Inicia sesión para ver tu cuenta*.
2. En **Correo Electrónico**, escriba el correo con el que se registró o con el que se creó su cuenta (por ejemplo, `correo@ejemplo.com`).
3. En **Contraseña**, escriba su contraseña.
4. Presione **Iniciar Sesión**. Mientras el sistema valida los datos, el botón mostrará *Ingresando...*; espere sin presionarlo de nuevo.
5. Si las credenciales son correctas, el sistema lo dirige automáticamente a la pantalla de inicio que corresponde a su perfil:

   | Perfil | Pantalla de inicio |
   |---|---|
   | Cliente | `/client/home` |
   | Recepcionista | `/receptionist/home` |
   | Gerente / Asistente | `/manager/home` |

   En el costado izquierdo aparecerá el **menú de navegación** de su perfil con un saludo (*Bienvenido, nombre* / *Bienvenida, nombre*). La navegación por el menú se detalla en la sección [5.1](#51-navegación-general).

**Validaciones y mensajes en el inicio de sesión**

| Mensaje | Cuándo aparece | Qué hacer |
|---|---|---|
| *El correo es obligatorio.* | El campo de correo está vacío. | Escriba su correo electrónico. |
| *El correo no es válido.* | El texto no tiene formato de correo (falta `@` o el dominio). | Revise que esté escrito como `usuario@dominio.com`. |
| *La contraseña es obligatoria.* | El campo de contraseña está vacío. | Escriba su contraseña. |
| *Correo o contraseña incorrectos* | El correo no existe o la contraseña no coincide. | Verifique mayúsculas/minúsculas y que el teclado no tenga el bloqueo de mayúsculas activo; si persiste, contacte a soporte. |
| *No se pudo iniciar sesión* | Error inesperado (por ejemplo, sin conexión con el servidor). | Verifique su conexión a internet e intente de nuevo en unos minutos. |

**Control de acceso por perfil**

- Cada perfil solo puede entrar a las pantallas que le corresponden. Si, estando autenticado, intenta abrir una dirección que pertenece a otro perfil (por ejemplo, un cliente que escribe una dirección `/manager/...`), el sistema lo regresará automáticamente a **su** pantalla de inicio.
- Si intenta abrir una dirección que no existe, el sistema lo llevará a su pantalla de inicio (o a la de inicio de sesión si no ha ingresado).
- Si intenta abrir una pantalla protegida **sin haber iniciado sesión**, el sistema lo llevará a la pantalla de inicio de sesión.
- Mientras tenga una sesión activa, las pantallas públicas (página principal, inicio de sesión y registro) lo redirigen a su pantalla de inicio.

### 3.4 Expiración de la sesión

Por seguridad, cada sesión **dura 24 horas** desde que se inicia. Al cumplirse ese tiempo, o si el sistema detecta que la sesión ya no es válida, aparece una ventana con el título **Tu sesión expiró** y el mensaje *Por seguridad, debes iniciar sesión nuevamente para continuar usando tu cuenta*.

1. Presione **Continuar**.
2. El sistema cierra la sesión y lo lleva a la pantalla de inicio de sesión.
3. Ingrese de nuevo sus credenciales (sección 3.3).

> Esta ventana no puede cerrarse haciendo clic fuera de ella: es necesario presionar **Continuar**. Guarde o termine cualquier operación pendiente antes de que se cumplan las 24 horas, ya que los datos no enviados se perderán.

### 3.5 Cierre de sesión

Cierre siempre su sesión al terminar de usar el sistema, especialmente en equipos compartidos o públicos.

**Desde el menú de navegación (todos los perfiles)**

1. En el menú lateral, presione **Cerrar sesión** (al final del menú, bajo las demás opciones).
   - En **teléfonos y tabletas**, el menú permanece oculto: presione primero el botón redondo con el ícono ☰ en la esquina superior izquierda para abrirlo.
2. Aparecerá la ventana de confirmación **¿Cerrar sesión?** con el texto *Vas a salir de tu cuenta. Tendrás que iniciar sesión de nuevo para volver a acceder.*
3. Elija una opción:
   - **Sí, cerrar sesión:** termina la sesión y lo lleva a la pantalla de inicio de sesión.
   - **Cancelar:** cierra la ventana y permanece en el sistema.

**Desde el perfil (clientes)**

1. Entre a **Mi Perfil** en el menú.
2. Presione **Cerrar Sesión** en el apartado correspondiente del perfil.
3. Confirme con **Sí, cerrar sesión** en la ventana que aparece.

**Qué ocurre al cerrar sesión**

- Se eliminan del navegador los datos de la sesión (credenciales de acceso y datos del usuario). Para volver a entrar deberá escribir de nuevo su correo y contraseña.
- Cerrar solamente la pestaña o el navegador **no** cierra la sesión: al volver a abrir la dirección dentro de las 24 horas de vigencia, entrará directamente a su cuenta. Use siempre **Cerrar sesión** en equipos que no sean de su uso exclusivo.

### 3.6 Recuperación de contraseña

La pantalla de inicio de sesión muestra el enlace **¿Olvidaste tu contraseña?**; sin embargo, **la recuperación de contraseña por cuenta propia aún no está disponible** en la plataforma: al presionar el enlace el sistema lo regresa a la pantalla de inicio de sesión.

Si olvidó su contraseña o desea cambiarla, proceda según su caso:

- **Cliente con la sesión todavía abierta:** cambie la contraseña desde **Mi Perfil** (opción de cambio de contraseña), **sin necesidad de ingresar su contraseña actual** (ver [5.5](#55-mi-perfil)). No necesita contactar a soporte.
- **Cliente sin una sesión abierta:** contacte a soporte técnico (ver [7.2](#72-cuentas-y-contraseñas)) e indique el correo con el que está registrado.
- **Recepcionista:** solicite al gerente o asistente que le asigne una contraseña nueva (ver *Restablecer la contraseña de un recepcionista* en [6.6](#66-personal)). Si no es posible, contacte a soporte técnico (ver [7.2](#72-cuentas-y-contraseñas)).
- **Gerente / Asistente:** contacte a soporte técnico (ver [7.2](#72-cuentas-y-contraseñas)) e indique el correo con el que está registrado.

---

## 4. Descripción de funcionalidades

Esta sección explica **qué hace** cada funcionalidad del sistema, quién puede usarla y qué reglas la gobiernan. Los pasos detallados para utilizarlas se encuentran en la sección [5. Instrucciones de uso](#5-instrucciones-de-uso); la administración de catálogos, en la sección [6](#6-administración-de-catálogos).

### 4.1 Panorama y matriz de funcionalidades por perfil

Este apartado resume, de un vistazo, **qué funcionalidades ofrece la plataforma, quién puede usarlas y en qué estado se encuentran**. Cada funcionalidad disponible se explica con detalle en los apartados 4.2 a 4.8; las que aún no lo están se enumeran en el 4.9.

**Estados de las funcionalidades**

| Estado | Significado |
|---|---|
| **Disponible** | Funciona actualmente en la plataforma. |
| **No disponible aún** | Está contemplada, pero todavía no puede utilizarse. Se enumera en el apartado [4.9](#49-funcionalidades-en-desarrollo). |

**Funcionalidades por perfil**

| Funcionalidad | Cliente | Recepcionista | Gerente / Asistente | Estado | Detalle |
|---|---|---|---|---|---|
| Acceso al sistema (registro, inicio y cierre de sesión, recuperación de contraseña) | ✔ | ✔ | ✔ | Disponible | [Sección 3](#3-acceso-al-sistema) |
| Manejo de catálogos | — | ✔ Según el catálogo | ✔ | Disponible | [4.2](#42-manejo-de-catálogos) |
| Programación de citas | ✔ Propias | ✔ A nombre de un cliente, de su sucursal | ✔ A nombre de un cliente, de sus sucursales | Disponible | [4.3.1](#431-programación-de-citas) |
| Consulta, edición, reprogramación y cancelación de citas | ✔ Propias, con 8 horas o más de anticipación | ✔ De su sucursal | ✔ De todas sus sucursales | Disponible | [4.3.2](#432-consulta-edición-reprogramación-y-cancelación) |
| Estado y progreso de la cita | ✔ Solo consulta | ✔ | ✔ | Disponible | [4.3.3](#433-estado-y-progreso-de-la-cita) |
| Recordatorios automáticos | ✔ Los recibe | — | — | Disponible | [4.4](#44-recordatorios-automáticos) |
| Historial del cliente | ✔ El propio | ✔ Parcial (ver nota 1) | ✔ Parcial (ver nota 1) | Disponible para el cliente; página dedicada para el personal no disponible aún | [4.5](#45-historial-del-cliente) |
| Recomendación personalizada de cortes | ✔ | — | — | Disponible | [4.6](#46-recomendación-personalizada-de-cortes) |
| Programa de fidelidad: conteo de citas completadas y consulta de avance | ✔ Consulta su avance | ✔ Consulta el avance de los clientes | ✔ Consulta el avance de los clientes | Disponible | [4.7](#47-programa-de-fidelidad) |
| Programa de fidelidad: recompensa automática | ✔ | ✔ | ✔ | Disponible | [4.7](#47-programa-de-fidelidad) |
| Gestión de niveles de stock mínimo | — | ✔ | ✔ | No disponible aún | [4.9](#49-funcionalidades-en-desarrollo) |
| Control de movimientos de inventario | — | ✔ | ✔ | No disponible aún | [4.9](#49-funcionalidades-en-desarrollo) |
| Generación de reportes administrativos | — | — | ✔ | Disponible | [4.8](#48-generación-de-reportes-administrativos) |

> **Nota:** el símbolo ✔ indica que el perfil puede usar la funcionalidad; el guion (—) indica que no forma parte de su perfil. Para las funcionalidades aún no disponibles, la columna muestra el perfil al que está destinada.
>
> **Nota 1 — Historial del cliente:** actualmente el cliente puede consultar su propio historial. El personal (recepcionista y gerente/asistente) no cuenta con una página dedicada para ello; en su lugar, puede consultar el historial de un cliente **filtrando las citas por nombre y fecha**. Una página dedicada al historial del cliente para el personal se desarrollará en el futuro (no disponible aún).

**Catálogos por perfil**

Además de las funcionalidades anteriores, el personal administra la información base de la barbería mediante catálogos. Su funcionamiento general se explica en el apartado [4.2](#42-manejo-de-catálogos) y las instrucciones de cada uno, en la sección [6. Administración de catálogos](#6-administración-de-catálogos).

| Catálogo | Cliente | Recepcionista | Gerente / Asistente | Detalle |
|---|---|---|---|---|
| Sucursales | — | Solo informativo, dentro de las citas | ✔ Administra | [6.2](#62-sucursales) |
| Turnos | — | — | ✔ Administra | [6.3](#63-turnos) |
| Categorías de servicios | — | Solo consulta | ✔ Administra | [6.4](#64-categorías-de-servicios) |
| Servicios | — | Solo consulta | ✔ Administra | [6.5](#65-servicios) |
| Personal (barberos y recepcionistas) | — | — | ✔ Administra | [6.6](#66-personal) |
| Clientes | — | ✔ Crea, consulta, actualiza y elimina | ✔ Administra | [6.7](#67-clientes) |
| Categorías de insumos | — | ✔ Crea, consulta, actualiza y elimina | ✔ Administra | [6.8](#68-categorías-de-insumos) |
| Insumos | — | ✔ Crea, consulta, actualiza y elimina | ✔ Administra | [6.9](#69-insumos) |
| Estilos y cortes | — | — | ✔ Administra | [6.10](#610-estilos-y-cortes) |

> **Nota:** el catálogo de *Estilos y cortes* lo administra únicamente el gerente o asistente, desde **Gestión › Estilos de corte**; su información alimenta las recomendaciones de corte (apartado 4.6).

**Alcance de cada perfil en las citas**

- El **cliente** solo ve y gestiona sus propias citas.
- El **recepcionista** gestiona las citas de **su sucursal**.
- El **gerente o asistente** gestiona las citas de **todas las sucursales a su cargo**.

Los barberos no son usuarios del sistema; por ello no aparecen en las tablas anteriores.

### 4.2 Manejo de catálogos

**Disponible para:** Recepcionista (según el catálogo) · Gerente/Asistente

Un **catálogo** es una lista de información base que la barbería registra y mantiene para que el sistema funcione. El manejo de catálogos permite al personal **crear, consultar, actualizar y eliminar** (operaciones **CRUD**) sus registros. El cliente no tiene acceso a esta función.

**Catálogos del sistema**

| Catálogo | Qué registra | Alcance |
|---|---|---|
| **Sucursales** | Locales de la barbería. | Las sucursales a cargo del gerente o asistente. |
| **Turnos** | Horarios de trabajo del personal. | Compartido por todas las sucursales. |
| **Categorías de servicios** | Grupos en los que se clasifican los servicios. | Compartido por todas las sucursales. |
| **Servicios** | Servicios que se ofrecen, con su duración y precio. | Compartido por todas las sucursales. |
| **Personal** | Barberos y recepcionistas. | Por sucursal. |
| **Clientes** | Cuentas de los clientes registrados. | Compartido por todas las sucursales. |
| **Categorías de insumos** | Grupos en los que se clasifican los insumos. | Compartido por todas las sucursales. |
| **Insumos** | Insumos internos, como tijeras o shampoo. | Por sucursal. |
| **Estilos y cortes** | Cortes que el sistema puede recomendar. | Compartido por todas las sucursales. |

Los permisos de cada perfil sobre estos catálogos se resumen en la tabla *Catálogos por perfil* del apartado [4.1](#41-panorama-y-matriz-de-funcionalidades-por-perfil).

**Operaciones disponibles**

| Operación | Qué permite |
|---|---|
| **Crear** | Dar de alta un registro nuevo mediante un formulario. |
| **Consultar** | Ver los registros en una tabla dividida en páginas, buscarlos por texto y, en algunos catálogos, filtrarlos. |
| **Actualizar** | Modificar los datos de un registro existente. En los catálogos que manejan estado, también permite reactivar registros inactivos (el personal dado de baja se reactiva desde el alta). |
| **Eliminar o dar de baja** | Según el catálogo, desactivar el registro o borrarlo definitivamente. |

**Reglas generales**

- **No se permiten registros duplicados**, por ejemplo, dos servicios con el mismo nombre. Los registros inactivos siguen contando.
- Algunos catálogos **dependen de otros**: por ejemplo, un servicio requiere una categoría de servicios activa.
- La **desactivación o baja** conserva el registro y su historial, y puede revertirse. Aplica a sucursales, categorías de servicios, servicios, personal y estilos de corte.
- La **eliminación definitiva** no puede deshacerse. Aplica a turnos, clientes, categorías de insumos e insumos.
- El sistema **impide algunas eliminaciones o bajas**, por ejemplo, la de un cliente o un barbero con citas pendientes.
- Un cambio en un catálogo **compartido** afecta a toda la barbería.

Las reglas comunes y el orden recomendado de configuración se detallan en el apartado [6.1](#61-conceptos-generales); los campos, procedimientos y errores frecuentes de cada catálogo, en los apartados [6.2](#62-sucursales) a [6.10](#610-estilos-y-cortes).

### 4.3 Gestión de citas

#### 4.3.1 Programación de citas

**Disponible para:** Cliente · Recepcionista · Gerente/Asistente

La programación de citas permite **reservar un horario con un barbero** para recibir uno o más servicios. El sistema calcula en tiempo real los horarios libres de cada barbero, de modo que solo se puede reservar un horario realmente disponible. Cada perfil accede a esta función desde la opción **Agendar Cita** de su menú.

**Qué se elige al programar una cita**

| Dato | Descripción |
|---|---|
| **Sucursal** | Local donde se realizará el servicio. |
| **Servicios** | Uno o más servicios del catálogo. Cada opción muestra su nombre, duración y precio. Un mismo servicio no puede elegirse dos veces en la misma cita. |
| **Fecha** | Día de la cita, que se elige en un calendario que indica qué días tienen horarios disponibles. |
| **Horario y barbero** | Hora de inicio y barbero que atenderá. Se elige entre los horarios libres del día; cada horario se muestra junto al nombre del barbero que lo ofrece. |
| **Cliente** | Persona a nombre de quien se agenda la cita. Solo lo indica el personal; cuando el cliente agenda por sí mismo, la cita queda a su nombre. |

Antes de confirmar, la pantalla muestra un resumen con la sucursal, la fecha, el horario, el barbero, los servicios elegidos, el **precio total** y la **duración total** de la cita.

**Cómo se calcula la disponibilidad**

- La **duración de la cita es la suma de las duraciones** de los servicios elegidos. Por ello, los horarios disponibles cambian si se agregan o se quitan servicios.
- Los horarios se ofrecen en **intervalos de 15 minutos**, dentro del turno de cada barbero. Después de una cita, el siguiente horario libre comienza justo cuando esta termina.
- Un barbero atiende **una sola cita a la vez**: no se ofrecen horarios que se empalmen con otra cita del mismo barbero.
- Solo se ofrecen barberos **activos** de la sucursal elegida y servicios **activos** del catálogo.
- La barbería abre **de lunes a sábado**. Los domingos aparecen como días cerrados y no pueden seleccionarse.
- Se puede agendar **desde el día de hoy y hasta con 30 días de anticipación**. No es posible reservar fechas pasadas ni, en el día de hoy, horas que ya transcurrieron.
- Si ya no hay horarios libres en un día, el calendario lo indica como lleno.

**Programación según el perfil**

| Perfil | Alcance |
|---|---|
| **Cliente** | Agenda únicamente **a su propio nombre**. Puede elegir cualquier sucursal activa. |
| **Recepcionista** | Agenda a nombre de un cliente, solo en **su sucursal**. |
| **Gerente / Asistente** | Agenda a nombre de un cliente en **cualquiera de las sucursales a su cargo**. |

El personal debe indicar para quién es la cita. Hay dos opciones:

- **Cliente registrado:** se busca por nombre, apellido o correo electrónico y se selecciona de la lista de resultados. La cita queda ligada a su cuenta: aparece en su historial y en su sección *Mis Citas*, suma al programa de fidelidad y genera recordatorios.
- **Visitante:** persona sin cuenta en la plataforma. Solo se captura su nombre (hasta 100 caracteres), sin teléfono ni correo. La cita de un visitante **no suma al programa de fidelidad ni genera recordatorios**, porque no hay una cuenta ni datos de contacto asociados.

> **Importante:** una cita de visitante nunca puede convertirse en la cita de un cliente registrado, ni al revés. Si el visitante después se registra, sus citas anteriores permanecen como citas de visitante.

**Resultado de la programación**

- Al confirmar, la cita se crea con estado **Agendada** y el sistema muestra el aviso *«Cita agendada correctamente»*; después lleva al usuario a su listado de citas (*Mis Citas* para el cliente, *Citas* para el personal). Los estados de la cita se describen en el apartado [4.3.3](#433-estado-y-progreso-de-la-cita).
- Si la cita lleva la **recompensa del programa de fidelidad** (o el resumen la anticipaba), en lugar de ese aviso se abre una **ventana de confirmación** con el resultado. Desde ella se puede ir al listado de citas o agendar otra (ver [4.7](#47-programa-de-fidelidad)).
- Si otra persona reserva el mismo horario mientras se completa el formulario, el sistema avisa que **el horario ya no está disponible**, actualiza los horarios y permite elegir otro; los datos capturados no se pierden.
- La cita **no admite capturar notas** al momento de agendarla. Las notas pueden agregarse después, al editar la cita (apartado [4.3.2](#432-consulta-edición-reprogramación-y-cancelación)).

**Aspectos a considerar**

- El sistema **no procesa pagos**: el precio mostrado es informativo y el pago se realiza de forma presencial en la barbería.
- Para cambiar la **sucursal** de una cita ya agendada es necesario cancelarla y programar una nueva; tampoco puede cambiarse el cliente de una cita.
- Los clientes que llegan sin cita se registran como *servicio sin cita*, función exclusiva del personal que se describe en el apartado [4.3.3](#433-estado-y-progreso-de-la-cita).
- Si al cliente le corresponde una recompensa del programa de fidelidad, esta se aplica automáticamente a la cita que se agende. El resumen muestra antes de confirmar el **servicio gratuito** y el **total a pagar**; consulte el apartado [4.7](#47-programa-de-fidelidad).

Los pasos detallados se encuentran en los apartados [5.2.1 Agendar una cita (cliente)](#521-agendar-una-cita-cliente) y [5.2.2 Agendar una cita (personal)](#522-agendar-una-cita-personal).

#### 4.3.2 Consulta, edición, reprogramación y cancelación

**Disponible para:** Cliente · Recepcionista · Gerente/Asistente

Una vez programada, la cita puede **consultarse, modificarse y cancelarse**. Esta función se encuentra en la opción **Mis Citas** del menú del cliente y en la opción **Citas** del menú del personal. Los pasos detallados están en los apartados [5.2.3](#523-consultar-y-filtrar-citas), [5.2.4](#524-editar-o-reprogramar-una-cita) y [5.2.5](#525-cancelar-una-cita).

**Consulta de citas**

| Perfil | Qué se muestra |
|---|---|
| **Cliente** | Únicamente **sus propias citas**, organizadas en tres pestañas: **Próximas citas**, **Citas pasadas** y **Citas canceladas**. Una cita pasa a *pasadas* cuando termina su horario o cuando se completó o se registró como ausencia. Se incluyen las citas de aproximadamente los últimos 11 meses (ver [4.5](#45-historial-del-cliente)). |
| **Recepcionista** | Las citas **de su sucursal**, en un solo listado. |
| **Gerente / Asistente** | Las citas de **todas las sucursales a su cargo**, en un solo listado, con la posibilidad de filtrar por sucursal cuando tiene más de una. |

Cada cita del listado muestra su identificador, la fecha de servicio, el cliente (solo en la vista del personal), los servicios, el barbero, la fecha en que fue creada y su estado. El listado se puede ordenar por **fecha de servicio** y se divide en páginas.

Para ubicar una cita, el personal cuenta con una **búsqueda por nombre o correo del cliente** y con filtros por fecha de servicio, fecha de creación, servicio y estado (además de sucursal para el gerente). El cliente puede filtrar por fecha de creación y servicio. Los filtros se aplican de inmediato. Cuando el personal no indica fechas de servicio, el listado muestra las citas **de hoy a los próximos 30 días**; el rango de fechas que se consulta no puede exceder **un año**.

> **Nota:** el personal no cuenta con una página dedicada al historial de un cliente; puede consultarlo buscando por su nombre o correo en el listado de citas (ver apartado [4.1](#41-panorama-y-matriz-de-funcionalidades-por-perfil), nota 1).

**Detalle de la cita**

Al seleccionar una cita se muestra su detalle: fecha, horario y duración, sucursal, barbero, cliente (en la vista del personal; las citas de visitantes se identifican con la etiqueta *Visitante*), servicios con su duración y precio, **total**, notas y el **seguimiento** de la cita. También se indican, cuando corresponde, si la cita es de un servicio sin cita (*walk-in*) y si incluye una recompensa del programa de fidelidad; en ese caso se señala el **servicio gratuito** y se muestra el **total a pagar**. El cliente ve el detalle en una página; el personal, en una ventana emergente.

El **precio y la duración** de cada servicio corresponden a los vigentes **al momento de agendar**: si el catálogo cambia después, las citas ya agendadas conservan sus valores originales.

**Qué se puede modificar en una cita**

| Dato | ¿Editable? | Observaciones |
|---|---|---|
| Fecha y hora | Sí, excepto en servicios sin cita | Dentro del periodo de reprogramación (ver más adelante). |
| Barbero | Sí | Solo entre los barberos **de la misma sucursal** de la cita. |
| Servicios | Sí | Se pueden agregar o quitar, siempre con al menos uno. La duración total se recalcula. |
| Notas | Sí | Hasta 500 caracteres. |
| Sucursal | No | Para cambiarla, cancele la cita y programe una nueva. |
| Cliente | No | Para cambiarlo, cancele la cita y programe una nueva. |

**Edición y reprogramación**

- **Editar** una cita incluye *reprogramarla* (cambiar fecha, hora o barbero) y cambiar sus servicios o notas.
- Solo pueden editarse las citas **futuras** con estado **Agendada** o **Reagendada**. Una vez que se registra la llegada del cliente (*Iniciada*), o cuando la cita ya comenzó, terminó o fue cancelada, **ya no puede editarse**.
- La nueva fecha debe estar dentro del periodo que va **desde el día en que se agendó la cita hasta 30 días después de ese día**. La cita puede moverse a un día anterior, a uno posterior o al mismo día en otro horario, siempre que sea una fecha futura.
- El nuevo horario debe estar **disponible**: respetar el turno del barbero, el horario de la sucursal (lunes a sábado) y la regla de una sola cita a la vez por barbero. El horario actual de la propia cita no bloquea su reprogramación.
- Si se **cambian los servicios** y la duración total aumenta, el sistema valida que el barbero tenga tiempo libre suficiente para la nueva duración; si no lo tiene, es necesario elegir otro horario u otro barbero.
- Si se cambia la **fecha, la hora o el barbero**, la cita pasa al estado **Reagendada**. Si solo se modifican los servicios o las notas, conserva su estado.
- En los **servicios sin cita** (*walk-in*), la **fecha y la hora no pueden modificarse**. Antes de la hora de inicio solo pueden cambiarse el barbero, los servicios y las notas, siempre que haya disponibilidad en el mismo horario.
- No existe un límite de veces que una cita puede reprogramarse ni se lleva un registro de los cambios realizados.

**Cancelación**

- Solo pueden cancelarse las citas **futuras** con estado **Agendada** o **Reagendada**.
- Al cancelar se puede indicar, de forma **opcional**, el **motivo** de la cancelación (hasta 255 caracteres). La acción **no se puede deshacer**.
- La cita cancelada cambia a estado **Cancelada**: ya no ocupa el horario del barbero, que vuelve a quedar disponible, y permanece en el historial (para el cliente, en la pestaña *Citas canceladas*).
- Si la cita incluía una **recompensa del programa de fidelidad**, el cliente **la conserva** y se le aplicará automáticamente en la siguiente cita que agende, ya sea que cancele el cliente o el personal. La recompensa solo se pierde si el cliente no se presenta y la cita se registra como *Ausencia* (ver apartado [4.7](#47-programa-de-fidelidad)).
- Como el sistema no procesa pagos, cancelar o reprogramar **no genera cargos ni reembolsos**.

**Reglas según el perfil**

| Perfil | Citas sobre las que puede actuar | Restricción de anticipación |
|---|---|---|
| **Cliente** | Únicamente las suyas. | Solo si faltan **8 horas o más** para la hora de la cita. Con menos tiempo no puede editarla ni cancelarla por sí mismo; el personal sí puede hacerlo. |
| **Recepcionista** | Las de su sucursal. | No aplica el límite de 8 horas; basta con que la cita siga siendo futura y esté Agendada o Reagendada. |
| **Gerente / Asistente** | Las de las sucursales a su cargo. | No aplica el límite de 8 horas; basta con que la cita siga siendo futura y esté Agendada o Reagendada. |

**Aspectos a considerar**

- Las citas de un **visitante** pueden editarse y cancelarse solo por el personal, ya que no tienen una cuenta asociada.
- Los **barberos no son usuarios** del sistema: no pueden consultar ni modificar citas. Quien reasigna o reprograma las citas de un barbero es el personal.
- Por ahora el sistema **no envía notificaciones** al cliente cuando el personal edita o cancela su cita; se recomienda avisarle directamente.

#### 4.3.3 Estado y progreso de la cita

**Disponible para:** Cliente (consulta) · Recepcionista · Gerente/Asistente

Toda cita tiene un **estado** que indica en qué punto se encuentra: desde que se agenda hasta que se atiende, se cancela o el cliente no se presenta. El estado se muestra en el listado de citas y en el detalle de cada cita, y cambia por acciones del personal o de forma **automática** según la hora de la cita.

**Estados de una cita**

| Estado | Significado | ¿Ocupa el horario del barbero? |
|---|---|---|
| **Agendada** | La cita fue programada y está pendiente de atenderse. | Sí |
| **Reagendada** | La cita fue agendada y luego se cambió su fecha, hora o barbero (ver [4.3.2](#432-consulta-edición-reprogramación-y-cancelación)). Se comporta igual que una cita agendada. | Sí |
| **Iniciada** | El cliente llegó y el personal registró su llegada (*check-in*). La cita está en curso. | Sí |
| **Completada** | La cita ya se atendió y terminó. | No |
| **Cancelada** | La cita se canceló antes de iniciar. | No |
| **Ausencia** | El cliente no se presentó. | No |

Las citas **Completada**, **Cancelada** y **Ausencia** son estados **finales**: una vez alcanzados, la cita ya no cambia de estado.

**Ciclo de vida de la cita**

| De | A | Cómo ocurre |
|---|---|---|
| Agendada / Reagendada | Reagendada | El cliente o el personal cambian la fecha, hora o barbero. |
| Agendada / Reagendada | Iniciada | El personal registra la llegada del cliente (*check-in*). |
| Agendada / Reagendada | Cancelada | El cliente o el personal cancelan la cita. |
| Agendada / Reagendada | Ausencia | **Automático**, 10 minutos después de la hora de inicio si no hubo check-in; o manual por la recepción. |
| Iniciada | Completada | **Automático**, al llegar la hora de término de la cita. |

**Registro de llegada (check-in)**

El check-in lo realiza **únicamente el personal**: la recepción en las citas de su sucursal y el gerente en las de sus sucursales. El cliente no lo registra por sí mismo.

- Solo puede registrarse en citas **Agendadas o Reagendadas**.
- Está disponible **desde 15 minutos antes de la hora de inicio** y **hasta antes de los 10 minutos posteriores** a la hora de inicio. Fuera de esa ventana, el sistema lo rechaza.
- En el **check-in anticipado** (los 15 minutos previos al inicio), el sistema solo lo permite si el **mismo barbero** no tiene otra cita pendiente en ese periodo. Si el barbero sigue ocupado con otra cita, deberá esperarse a la hora de inicio.
- Desde la hora de inicio y hasta los 10 minutos posteriores, el check-in se permite sin esa condición.
- El check-in **no mueve la cita**: la hora de inicio y de término agendadas no cambian aunque el cliente llegue antes o después.
- Una vez registrado el check-in, la cita **ya no puede editarse ni cancelarse**.

**Transiciones automáticas**

El sistema revisa las citas **cada minuto** y las actualiza sin intervención del personal:

- **Completada:** una cita *Iniciada* pasa a *Completada* cuando llega su **hora de término**. La hora de cierre registrada es la hora de término agendada, aunque el cliente haya llegado tarde; los minutos de tolerancia de llegada no extienden la cita.
- **Ausencia:** una cita *Agendada* o *Reagendada* sin check-in pasa a *Ausencia* **10 minutos después de su hora de inicio**. Al hacerlo, el horario del barbero queda libre.
- **Check-in de servicios sin cita:** ver el siguiente apartado.

**Ausencia registrada manualmente**

La **recepción** puede marcar una cita como *Ausencia* sin esperar a la transición automática, a partir de la hora de inicio programada, mediante la opción **Marcar inasistencia** del detalle de la cita. Solo aplica a citas Agendadas o Reagendadas que no sean servicios sin cita. Una vez confirmada, la acción no puede revertirse.

**Servicios sin cita**

Es el caso del cliente que **llega sin haber agendado**. El personal lo registra el mismo día como una cita normal, con barbero, servicios y horario disponibles, y puede ser a nombre de un cliente registrado o de un visitante.

- Se registra desde la página **Agendar Cita** del personal, con el botón **Registrar servicio sin cita**. Para volver al agendado normal se usa el botón **Agendar cita con fecha**.
- En este modo no se elige un día en el calendario: el sistema muestra el **próximo horario disponible de hoy de cada barbero** de la sucursal para los servicios elegidos, y deja **preseleccionado el más próximo**. El personal comunica las opciones al cliente y selecciona la que este prefiera.
- Solo pueden registrarse servicios **del día en curso**. Si ya no queda disponibilidad hoy para los servicios elegidos, el sistema indica que no es posible registrarlo y se debe ofrecer al cliente agendar otro día.
- Los clientes no pueden crear servicios sin cita.
- Se crean como una cita *Agendada*. Mientras no llegue su hora de inicio pueden cancelarse y se pueden editar el barbero, los servicios y las notas; la **fecha y la hora no pueden modificarse**.
- Al llegar la hora de inicio, el sistema **registra el check-in automáticamente** y la cita pasa a *Iniciada*; al llegar la hora de término, pasa a *Completada*.
- **Nunca pasan a *Ausencia***, porque el cliente ya se encuentra en la barbería. No requieren que el personal registre su llegada.
- En los listados se identifican con la etiqueta **Walk-in**, y en su seguimiento aparece como *Walk-in registrado*.

El procedimiento paso a paso se encuentra en el apartado [5.2.7](#527-registrar-un-servicio-sin-cita).

**Seguimiento de la cita**

El detalle de cada cita incluye una **línea de tiempo** con los hechos relevantes y su fecha y hora, en orden cronológico:

| Evento | Cuándo aparece |
|---|---|
| **Cita agendada** (o **Walk-in registrado**) | Siempre; corresponde a la creación de la cita. |
| **Cita reagendada** | Cuando se cambió fecha, hora o barbero; indica la fecha original. |
| **Check-in registrado** | Cuando el cliente llegó (para servicios sin cita se indica *Check-in automático*). |
| **Cliente ausente** | Cuando la cita pasó a *Ausencia*. |
| **Cita cancelada** | Cuando se canceló, junto con el motivo si se indicó. |
| **Cita completada** | Cuando la cita terminó. |

El **cliente** consulta el estado y el seguimiento de sus citas en el detalle de cada una (*Mis Citas*); el **personal**, en el listado y en el detalle de **Citas**. El personal puede filtrar el listado por estado.

**Efecto en el programa de fidelidad**

El estado final de la cita determina cómo avanza el conteo de servicios del cliente registrado (ver [4.7](#47-programa-de-fidelidad)):

| Estado final | Cita sin recompensa | Cita con recompensa |
|---|---|---|
| **Completada** | Suma 1 cita al conteo. | Se **restan 6** al conteo (el cliente ya usó su servicio gratuito); si tenía más de 6, conserva el excedente. Por ejemplo, un conteo de 8 queda en 2. |
| **Ausencia** | Sin cambio. | El cliente **pierde la recompensa** y su conteo se reinicia a cero, incluido el excedente. |
| **Cancelada** | Sin cambio. | Sin cambio: el cliente **conserva** la recompensa y se le aplicará automáticamente en la siguiente cita que agende. |

Las citas de visitantes nunca modifican ningún conteo. El detalle de cómo se otorga la recompensa y dónde se consulta el avance se explica en el apartado [4.7](#47-programa-de-fidelidad).

**Reglas según el perfil**

| Acción | Cliente | Recepcionista | Gerente / Asistente |
|---|---|---|---|
| Consultar estado y seguimiento | ✔ Sus citas | ✔ De su sucursal | ✔ De sus sucursales |
| Registrar check-in | — | ✔ De su sucursal | ✔ De sus sucursales |
| Marcar inasistencia | — | ✔ De su sucursal | — |
| Registrar servicio sin cita | — | ✔ De su sucursal | ✔ De sus sucursales |
| Transiciones automáticas | Las reciben sus citas | Las reciben las citas de su sucursal | Las reciben las citas de sus sucursales |

### 4.4 Recordatorios automáticos

**Disponible para:** Cliente

El sistema envía a los clientes un aviso automático antes de cada cita para reducir las inasistencias. Los recordatorios llegan por **Telegram**, por lo que el cliente debe vincular antes su cuenta de la plataforma con la aplicación. El personal no interviene en el envío ni necesita configurar nada.

**Cuándo se envían**

Cada cita genera hasta **dos recordatorios**:

| Recordatorio | Se envía aproximadamente | Contenido |
|---|---|---|
| Primer aviso | **24 horas** antes de la cita | Saludo con el nombre del cliente, la anticipación (24 horas) y la fecha y hora de la cita |
| Segundo aviso | **4 horas** antes de la cita | Igual que el anterior, indicando 4 horas de anticipación |

El mensaje también recuerda que, si necesita reprogramar o cancelar, debe hacerlo desde la plataforma con anticipación (recuerde que el cliente solo puede modificar su cita con **8 horas o más** de aviso; ver [4.3.2](#432-consulta-edición-reprogramación-y-cancelación)).

El sistema revisa las citas próximas **cada 15 minutos**, por lo que el mensaje puede llegar con una diferencia de algunos minutos respecto a la hora exacta: el primer aviso llega entre unas 24 horas y 15 minutos y 23 horas y 30 minutos antes de la cita, y el segundo entre unas 4 horas y 15 minutos y 3 horas y 30 minutos antes.

**Qué citas generan recordatorio**

| Situación de la cita | ¿Genera recordatorio? |
|---|---|
| Cita **Agendada** o **Reagendada** de un cliente registrado | Sí |
| Cita **Reagendada** | Sí, con la **nueva** fecha y hora: los avisos se calculan sobre el horario vigente |
| Cita de un **visitante** (sin cuenta) | No: no hay datos de contacto asociados |
| **Servicio sin cita** (walk-in) | No: se atiende en el momento |
| Cita **Cancelada**, **Iniciada**, **Completada** o **Ausencia** | No |
| Cita agendada o reprogramada con **menos de 23 horas y 30 minutos** de anticipación | No recibe el primer aviso; solo puede recibir el segundo, si todavía faltan al menos 3 horas y 30 minutos |
| Cita agendada o reprogramada con **menos de 3 horas y 30 minutos** de anticipación | No recibe recordatorios |
| Cliente que **no ha vinculado** Telegram | No recibe el aviso; el sistema deja constancia de que no pudo enviarse |

> **Avisos no garantizados:** hay un margen de **15 minutos por encima de cada límite** en el que el aviso puede llegar o no, según el momento en que el sistema realice su siguiente revisión:
>
> - **Aviso de 24 horas:** si al agendar o reprogramar faltan entre **23 horas y 30 minutos** y **23 horas y 45 minutos**.
> - **Aviso de 4 horas:** si al agendar o reprogramar faltan entre **3 horas y 30 minutos** y **3 horas y 45 minutos**.

**Cómo vincular Telegram (cliente)**

La vinculación se hace una sola vez desde la opción **Recordatorios** del menú del cliente:

1. Ingrese a **Recordatorios**. Si su cuenta aún no está vinculada, la pantalla muestra el título **Vincula tu cuenta** y un **código QR**.
2. Escanee el código con la cámara de su teléfono. Se abrirá la conversación con el bot de Mr. Barber en Telegram.
3. En Telegram, presione **Iniciar**. El bot responderá con un mensaje de confirmación que indica que la cuenta quedó vinculada y que recibirá avisos 24 y 4 horas antes de cada cita.
4. Regrese a la plataforma. La pantalla se actualiza al volver a la pestaña; si no lo hace, presione **Ya escanee el código**.
5. Cuando la vinculación se completó, la pantalla muestra la etiqueta **Notificaciones Activas** y el mensaje **Telegram vinculado**.

📷 **[Apoyo visual pendiente — Figura 4.4-1: pantalla Recordatorios con el código QR para vincular]**

📷 **[Apoyo visual pendiente — Figura 4.4-2: pantalla Recordatorios con la cuenta vinculada]**

📷 **[Apoyo visual pendiente — Figura 4.4-3: mensaje de confirmación del bot y ejemplo de recordatorio recibido en Telegram]**

**Qué hace el personal**

- El personal **no** puede ver ni editar los recordatorios de un cliente, ni vincular Telegram a su nombre: la vinculación solo la hace el propio cliente, desde su cuenta.
- Si el cliente pregunta por qué no recibe avisos, el personal puede orientarlo con las tablas de esta sección y con los errores frecuentes que se muestran a continuación.
- Al agendar una cita para un cliente registrado, conviene recordarle que active **Recordatorios** en su cuenta (ver [5.2.2](#522-agendar-una-cita-personal)).

**Errores frecuentes y cómo resolverlos**

| Situación | Causa probable | Qué hacer |
|---|---|---|
| El QR no se muestra y queda en **Generando QR…** | La plataforma no pudo generar el código | Recargue la página. Si persiste, informe a la gerencia |
| El bot responde **«El enlace de vinculación no es válido. Genera un nuevo código QR desde tu cuenta.»** | El enlace que se abrió está incompleto o se modificó | Vuelva a **Recordatorios** y escanee de nuevo el código QR de la pantalla |
| El bot responde **«No encontramos tu cuenta de cliente en el sistema.»** | La cuenta que inició sesión no es de un cliente registrado | Verifique que haya iniciado sesión con su cuenta de cliente y repita el escaneo |
| El bot responde **«Ocurrió un error al vincular tu cuenta. Intenta escanear el código nuevamente.»** | Falla temporal del sistema | Escanee el código otra vez en unos minutos |
| Al abrir el bot sin el código, este solo da la bienvenida y pide escanear el QR | Se entró al bot directamente, sin pasar por el QR | Entre a **Recordatorios** en la plataforma y escanee el código |
| La pantalla sigue mostrando el QR después de presionar **Iniciar** en Telegram | La pantalla aún no se actualiza | Presione **Ya escanee el código** |
| La cuenta aparece vinculada, pero no llegó el recordatorio | La cita es de un visitante, un servicio sin cita o ya no está Agendada/Reagendada; o se agendó con muy poca anticipación (ver tabla anterior); o el cliente bloqueó el bot en Telegram | Revise el estado y la anticipación de la cita; pida al cliente verificar que no haya bloqueado el bot de Mr. Barber |

**Recomendaciones de uso**

- **Para el cliente:** vincule Telegram **antes** de agendar su primera cita; así recibirá desde el principio ambos avisos. Si la vincula con una cita ya agendada, solo recibirá los avisos cuyo horario todavía no haya pasado.
- Conserve la conversación con el bot de Mr. Barber y **no lo bloquee**; de lo contrario no podrá recibir los mensajes.
- Si recibe el recordatorio y ya **no podrá asistir**, cancele o reprograme su cita desde **Mis Citas** lo antes posible, recordando la regla de 8 horas.
- Al reprogramar, los avisos se calculan de nuevo con el nuevo horario; no es necesario hacer nada adicional.
- Los recordatorios son **informativos**: no confirman la cita ni sustituyen el registro de llegada del cliente (ver [4.3.3](#433-estado-y-progreso-de-la-cita)).

> **Nota:** el único canal de recordatorios es **Telegram**. El sistema **no envía** confirmación al agendar una cita ni avisos cuando una cita se edita o se cancela. Tampoco existe una opción para **desvincular** Telegram desde la plataforma.

### 4.5 Historial del cliente

**Disponible para:** Cliente

> **Perfil de personal (recepcionista y gerente/asistente):** la consulta del historial de un cliente mediante una **página dedicada** es una **funcionalidad en desarrollo** (ver [4.9](#49-funcionalidades-en-desarrollo)). Mientras tanto, el personal puede localizar las citas de un cliente buscándolo por nombre o correo y filtrando por fecha en el listado de **Citas** (ver [4.3.2](#432-consulta-edición-reprogramación-y-cancelación) y la nota 1 de [4.1](#41-panorama-y-matriz-de-funcionalidades-por-perfil)). Esta sección describe únicamente el historial que consulta el **cliente**.

El historial del cliente es el registro de **todas las citas ligadas a su cuenta**: las que ya se atendieron, las que no se concretaron y las que canceló. Se consulta en la opción **Mis Citas** del menú, que reúne en una sola pantalla las citas próximas y el historial. Las citas agendadas a nombre del cliente por la recepción o la gerencia también aparecen aquí, siempre que se hayan registrado como **cliente registrado** (las citas de visitantes no pertenecen a ninguna cuenta).

**Qué incluye el historial**

El historial se organiza en tres pestañas. Cada una muestra, junto a su nombre, el **número de citas** que contiene:

| Pestaña | Qué contiene |
|---|---|
| **Próximas citas** | Citas Agendadas, Reagendadas o Iniciadas cuyo horario aún no termina. No es parte del historial propiamente dicho, pero es la vista inicial de *Mis Citas*. |
| **Citas pasadas** | Citas **Completadas**, citas con estado **Ausencia** (no se presentó) y citas cuyo horario ya terminó. Es el historial de servicios recibidos. |
| **Citas canceladas** | Citas con estado **Cancelada**, ya sea que las haya cancelado el cliente o el personal. |

- **Periodo consultable:** *Mis Citas* muestra las citas de aproximadamente los **últimos 11 meses** y de los **próximos 30 días**. Las citas más antiguas no aparecen en el listado.
- **Orden:** en *Próximas citas*, la más cercana primero; en *Citas pasadas* y *Citas canceladas*, la más reciente primero. Puede invertirse el orden presionando el encabezado **Fecha de servicio**.
- **Páginas:** el listado muestra 8 citas por página y, al pie, el rango de citas visibles con los controles para cambiar de página.

**Datos que muestra cada cita en el listado**

| Columna | Contenido |
|---|---|
| **#** | Número de la cita dentro del listado (no es un identificador permanente). |
| **Fecha de servicio** | Fecha y horario de inicio y fin. |
| **Servicios** | Servicios de la cita. Una estrella indica que la cita **incluye un servicio gratis** del programa de fidelidad (ver [4.7](#47-programa-de-fidelidad)). |
| **Barbero** | Barbero que atendió o atenderá la cita y su sucursal. |
| **Creada** | Fecha en que se agendó la cita. |
| **Estado** | Estado de la cita (ver [4.3.3](#433-estado-y-progreso-de-la-cita)). Si la cita fue un servicio sin cita, se acompaña de la etiqueta *Walk-in*. |

**Detalle de una cita del historial**

Al seleccionar una cita se abre su página de detalle, con su fecha, horario y duración, sucursal, barbero, servicios con su duración y precio vigentes al agendar, **total**, notas y el **seguimiento** (los eventos por los que pasó la cita, por ejemplo agendada, reagendada, check-in, completada o cancelada). Las citas pasadas y canceladas son de **solo consulta**: no ofrecen las opciones *Editar cita* ni *Cancelar cita*. Para regresar al listado se usa la opción **Mis Citas** del menú.

**Cómo encontrar una cita en el historial**

Presione el botón **Filtros** para abrir el panel. El cliente puede combinar:

- **Fecha de creación (desde / hasta):** cuándo se agendó la cita, en formato *dd/mm/aaaa*.
- **Servicio:** muestra solo las citas que incluyeron ese servicio. La lista contiene únicamente los servicios que el cliente ha agendado.

Los filtros se aplican de inmediato y el botón **Filtros** indica cuántos hay activos. **Restablecer filtros** los limpia. No hay filtros por fecha de servicio ni por estado, porque las pestañas ya separan las citas por situación.

📷 **[Apoyo visual pendiente — Figura 4.5-1: pantalla Mis Citas con las pestañas Próximas, Pasadas y Canceladas]**

📷 **[Apoyo visual pendiente — Figura 4.5-2: panel de filtros del historial]**

📷 **[Apoyo visual pendiente — Figura 4.5-3: detalle de una cita completada, con su seguimiento]**

**Aspectos a considerar**

- El historial muestra **solo las citas del cliente que inició sesión**; no puede consultar las de otras personas.
- Las citas de un servicio **sin cita** (*walk-in*) agendadas por el personal a nombre del cliente aparecen también en su historial.
- Si el cliente **elimina su cuenta**, **se pierde su historial de citas** y sus puntos de lealtad (así lo advierte la plataforma antes de confirmar). Elimine la cuenta solo si no necesita conservar esa información.
- El historial de **recomendaciones de corte** es independiente y se consulta en la opción **Recomendación de corte** (ver [4.6](#46-recomendación-personalizada-de-cortes)).

**Errores frecuentes y cómo resolverlos**

| Mensaje o situación | Causa probable | Qué hacer |
|---|---|---|
| **«No se pudieron cargar tus citas.»** | Falla temporal de conexión o del sistema | Presione **Reintentar**. Si persiste, recargue la página o intente más tarde |
| **«Aún no tienes citas pasadas.»** / **«No tienes citas canceladas.»** / **«No tienes citas próximas.»** | La pestaña no tiene citas | No es un error: indica que aún no hay citas en esa categoría |
| **«No hay citas que coincidan con los filtros.»** | Los filtros aplicados excluyen todas las citas | Presione **Restablecer filtros** o amplíe el rango de fechas |
| **«Usa el formato dd/mm/aaaa»** | La fecha de los filtros está incompleta o mal escrita | Escriba la fecha con día, mes y año (por ejemplo, 05/03/2026) |
| **«Debe ser posterior a la fecha inicial»** | La fecha *hasta* es anterior a la fecha *desde* | Corrija el rango |
| No aparece una cita antigua | Quedó fuera del periodo consultable (más de 11 meses) | No es posible consultarla desde *Mis Citas* |
| Falta una cita que el cliente recuerda | Se agendó como **visitante** o a nombre de otra cuenta | Verifique con la recepción a nombre de quién se registró |

**Recomendaciones de uso**

- Revise **Citas pasadas** para recordar qué servicios y con qué barbero se atendió; puede usarlo para repetir un servicio al agendar de nuevo.
- Consulte **Citas canceladas** si necesita confirmar que una cita quedó cancelada.
- Use el filtro por **Servicio** para ver cuántas veces ha agendado un servicio en particular.
- Si una cita no aparece donde espera, revise las **otras pestañas** y los **filtros activos** (el contador del botón *Filtros* lo indica).
- Para el procedimiento paso a paso, consulte [5.2.3](#523-consultar-y-filtrar-citas) y [5.6](#56-historial-del-cliente).

### 4.6 Recomendación personalizada de cortes

**Disponible para:** Cliente

La plataforma sugiere al cliente cortes de cabello adecuados a su **estructura facial** y a sus **preferencias**, a partir de una fotografía de su rostro. Se utiliza desde la opción **Recomendación de corte** del menú del cliente. Es una **guía de apoyo**: la sugerencia no limita lo que el cliente puede reservar ni se vincula con la cita; el cliente decide qué servicio agendar, y puede comentarlo con su barbero.

**Cómo funciona**

1. **El cliente aporta una foto.** Puede **subir** una imagen de su dispositivo (también arrastrándola a la zona indicada) o **tomarla con la cámara**. Si ya generó una recomendación antes, puede **reutilizar la última foto** que subió.
2. **Opcionalmente describe lo que busca.** El campo **Preferencias** admite hasta **500 caracteres** (largo, estilo, mantenimiento, ocasión, etc.).
3. **El sistema analiza la foto.** La primera vez, identifica la **estructura facial** del cliente (por ejemplo, ovalada, redonda o cuadrada) y la guarda en su cuenta, de modo que no se vuelve a calcular en las siguientes solicitudes mientras no se cambie la foto.
4. **El sistema selecciona cortes del catálogo.** Solo se pueden recomendar **cortes registrados en el catálogo de la barbería** (ver [6.10](#610-estilos-y-cortes)); se consideran los que corresponden a la estructura facial del cliente y, si no hay ninguno, el resto de los cortes activos.
5. **Se muestra el resultado** en una ventana llamada **Tu recomendación** y se guarda en el historial del cliente.

**Qué incluye una recomendación**

| Elemento | Descripción |
|---|---|
| **Cortes sugeridos** | Uno o varios cortes del catálogo, mostrados como etiquetas. Los que tienen fotografía de referencia muestran un **ícono de ojo**; al presionarlos se despliega la imagen del corte. |
| **Recomendación** | Texto que resume la sugerencia. |
| **Por qué** | Explicación del motivo por el que se sugieren esos cortes. |
| **Confianza** | Porcentaje que indica qué tan seguro está el sistema de la sugerencia. Es un indicador orientativo. |

**Cuando ningún corte se ajusta**

Si ninguno de los cortes del catálogo se ajusta a las preferencias del cliente, el sistema no inventa uno: muestra el mensaje *«Ninguno de los cortes existentes parece ajustarse a tus preferencias, te sugerimos hablar directamente con tu barbero»* junto con el **Motivo**. En el historial, este resultado aparece como **Sin corte adecuado**. Esto no es un error: el cliente puede ajustar sus preferencias y volver a intentarlo, o comentar directamente su idea con el barbero.

**Historial de recomendaciones**

En la misma pantalla, el apartado **Recomendaciones anteriores** lista las recomendaciones del cliente, de la más reciente a la más antigua. Cada una muestra su **fecha** y los **cortes sugeridos** (o *Sin corte adecuado*). Al presionarla se expande para ver los cortes, la sugerencia, el **por qué** (o el **motivo**) y la **confianza**; desde ahí también pueden verse las fotos de referencia de los cortes. Solo se guardan las solicitudes que obtuvieron un resultado; las que fallan no aparecen. Si un corte se da de baja con posterioridad, sigue apareciendo en las recomendaciones anteriores; si se edita, el historial muestra su nombre y su foto actuales.

**Requisitos de la foto**

- Debe ser una imagen en formato **JPG (JPEG), PNG o WEBP**, de **máximo 5 MB**.
- Se recomienda una foto **de frente, con buena iluminación y sin gorra ni lentes**, como indica la propia pantalla.
- La foto nueva **reemplaza** a la anterior: la plataforma conserva únicamente la última foto subida para poder reutilizarla.
- Al subir una foto nueva se vuelve a identificar la estructura facial.

**Quién puede usarla**

| Perfil | Acceso |
|---|---|
| **Cliente** | Puede generar recomendaciones y consultar las suyas. |
| **Recepcionista** y **Gerente / Asistente** | No cuentan con esta función; no aparece en su menú. |

📷 **[Apoyo visual pendiente — Figura 4.6-1: pantalla Recomendación de corte con el formulario y el historial]**

📷 **[Apoyo visual pendiente — Figura 4.6-2: ventana «Tu recomendación» con los cortes sugeridos]**

📷 **[Apoyo visual pendiente — Figura 4.6-3: resultado «Sin corte adecuado»]**

**Errores frecuentes y cómo resolverlos**

| Mensaje o situación | Causa probable | Qué hacer |
|---|---|---|
| **«Sube o toma una foto para continuar.»** | Se presionó *Obtener recomendación* sin foto | Presione **Subir foto** o **Usar cámara**, o marque **Usar la última foto subida** si está disponible |
| **«El archivo debe ser una imagen.»** | El archivo seleccionado no es una imagen | Elija una imagen JPG (JPEG), PNG o WEBP |
| **«La imagen no debe pesar más de 5 MB.»** | La foto es demasiado grande | Use una foto de menor tamaño o reduzca su resolución |
| **«Permiso de cámara denegado. Habilítalo en tu navegador o sube una foto.»** | El navegador no tiene permiso para usar la cámara | Permita el acceso a la cámara en el navegador o suba una foto desde el dispositivo |
| **«No se encontró ninguna cámara en este dispositivo.»** | El dispositivo no tiene cámara | Suba una foto desde el dispositivo |
| **«La cámara está siendo usada por otra aplicación.»** | Otro programa ocupa la cámara | Cierre la otra aplicación e intente de nuevo |
| **«Tu navegador no permite usar la cámara. Sube una foto en su lugar.»** | Navegador sin soporte de cámara | Suba una foto desde el dispositivo |
| **«No pudimos usar tu última foto. Sube o toma una nueva para continuar.»** | La foto guardada ya no puede utilizarse | Suba o tome una foto nueva |
| **«No se pudo generar la recomendación. Intenta de nuevo.»** | Falla temporal del servicio de recomendación, de la conexión, o la foto no pudo procesarse | Intente de nuevo en unos minutos; si persiste, use otra foto con mejor iluminación y de frente |
| **«No se pudo cargar el historial. Intenta de nuevo.»** | Falla temporal al consultar el historial | Recargue la página |
| **«Aún no has generado ninguna recomendación. Sube una foto para obtener la primera.»** | El cliente no tiene recomendaciones | No es un error: genere la primera |

**Recomendaciones de uso**

- Use una foto **de frente, con el rostro despejado, buena luz** y sin gorra ni lentes: de ello depende que el sistema identifique correctamente su estructura facial.
- Si ya subió una foto que le parece adecuada, use **Usar la última foto subida** para agilizar nuevas consultas. Si cambió mucho su aspecto (por ejemplo, el largo del cabello o la barba), suba una foto nueva.
- Escriba **preferencias concretas** (largo deseado, tiempo que desea dedicarle al peinado, ocasión) para obtener sugerencias más útiles; puede dejarlas en blanco.
- Considere la recomendación como una **orientación**, no como una indicación obligatoria: confírmela con su barbero antes o durante la cita.
- Revise **Recomendaciones anteriores** para volver a ver un corte que le interesó y mencionárselo al barbero.
- Para ver el procedimiento paso a paso, consulte [5.3](#53-obtener-una-recomendación-de-corte).

### 4.7 Programa de fidelidad

**Disponible para:** Cliente (consulta de su avance y uso de la recompensa) · Recepcionista y Gerente/Asistente (consulta del avance de los clientes y agendado de citas con recompensa)

El programa de fidelidad premia la constancia de los **clientes registrados**: al completar **6 citas**, la **siguiente cita que agenden incluye un servicio gratis**. El cliente no solicita, elige ni confirma nada: la recompensa se aplica **automáticamente**. En las pantallas de la plataforma aparece con el nombre **Programa de lealtad**.

**Cómo funciona**

1. **Se acumulan citas completadas.** Cada cita que llega al estado **Completada** suma **1** al conteo del cliente, sin importar cuántos servicios incluyó ni cuánto costaron.
2. **Se alcanza la meta.** Cuando el conteo llega a **6**, el cliente tiene una recompensa disponible.
3. **Se aplica al agendar.** La **siguiente cita que se agende** para ese cliente se crea como cita con recompensa y se identifica como **Incluye un servicio gratis**. Da igual quién la agende: el propio cliente, o la recepción o la gerencia a su nombre, incluido un servicio sin cita.
4. **Se usa la recompensa.** Al completarse esa cita, se **restan 6** al conteo y se conserva cualquier avance adicional.

**Qué cubre la recompensa**

- La recompensa cubre **un solo servicio: el más barato de la cita**.
- Si la cita tiene **un solo servicio**, ese servicio es gratis y, por tanto, **toda la cita es gratis**.
- Si la cita tiene **varios servicios**, el cliente paga todos menos el más barato. Si dos servicios empatan en el precio más bajo, el descuento es el mismo sin importar cuál se considere gratuito.
- Los precios del catálogo no se modifican: la cita conserva los precios reales y solo se identifica cuál servicio es gratuito.
- Si se **modifican los servicios** de una cita con recompensa, el servicio gratuito se **recalcula**: siempre es el más barato de los servicios con que la cita termine.
- La plataforma **no cobra ni gestiona pagos**: el pago se realiza en persona en la barbería, por lo que el personal debe cobrar considerando el servicio gratuito.

**Reglas importantes**

| Regla | Detalle |
|---|---|
| **Solo clientes registrados** | Las citas de visitantes (clientes sin cuenta) **no suman** al conteo ni reciben recompensa. |
| **Automática y obligatoria** | No se puede elegir ni rechazar. Se aplica a la primera cita que se agenda una vez alcanzada la meta. |
| **Una recompensa abierta a la vez** | Mientras el cliente tenga una cita con recompensa **Agendada, Reagendada o Iniciada**, cualquier otra cita que agende es una cita normal. |
| **Se evalúa al agendar** | La recompensa se decide en el momento de crear la cita y **no es retroactiva**: las citas agendadas antes de llegar a 6 se mantienen como citas normales, aunque se completen después. Editar una cita nunca agrega ni quita la recompensa. |
| **No caduca** | La recompensa no tiene fecha de vencimiento. |
| **Válida en cualquier sucursal** | El conteo es global: se acumula y se usa en cualquier sucursal, con cualquier barbero. |
| **Sin promociones combinables** | No existen otras promociones con las que se pueda combinar. |
| **El personal no la activa** | La recepción y la gerencia no necesitan hacer nada para aplicarla ni pueden quitarla o asignarla manualmente. |

**Qué pasa según cómo termine la cita con recompensa**

| Resultado de la cita | Efecto en la recompensa y en el conteo |
|---|---|
| **Completada** | Se usa la recompensa y se **restan 6** al conteo. Si había avance adicional, se conserva. |
| **Cancelada** (por el cliente o por el personal) | La recompensa **no se pierde**: el cliente la conserva y se aplica automáticamente en la siguiente cita que agende. El conteo no cambia. |
| **Ausencia** (el cliente no se presentó), registrada de forma automática o manual | El cliente **pierde la recompensa** y su conteo **vuelve a cero**, incluido el avance adicional. Es una regla intencional, para incentivar la asistencia. |

**Ejemplos**

| Situación | Resultado |
|---|---|
| El cliente tiene 5 citas completadas y agenda otra | Cita normal. Al completarla, el conteo pasa a 6. |
| El cliente tiene 6 y agenda | La cita **incluye un servicio gratis**. Al completarla, el conteo queda en **0**. |
| El cliente tiene 8 y agenda | Cita con recompensa. Al completarla, el conteo queda en **2** (8 − 6). |
| El cliente tiene 12 y completa su cita con recompensa | El conteo queda en **6**, por lo que su siguiente cita vuelve a incluir la recompensa. |
| El cliente tiene 6, agenda y luego cancela | Conserva la recompensa; la siguiente cita que agende la incluirá. |
| El cliente tiene 8, agenda con recompensa y no se presenta | Pierde la recompensa y el conteo queda en **0**. |
| Una cita de un visitante se completa | No cambia ningún conteo. |

**Consulta del avance (cliente)**

El cliente consulta su avance en la tarjeta **Programa de lealtad** de la página **Mi Perfil** (ver [5.5](#55-mi-perfil)). La tarjeta muestra:

- El texto **«N de 6 citas completadas»** y **6 estrellas**, que se rellenan conforme avanza el conteo.
- Cuánto falta para la meta (**Faltan N citas** o **Falta 1 cita**). Al alcanzarla indica **Meta alcanzada** o, si hay avance adicional, cuántas citas extra lleva acumuladas (por ejemplo, **+2 citas extra acumuladas**).
- El apartado desplegable **¿Cómo funciona el programa de lealtad?**, con el resumen de las reglas.

Cuando hay una recompensa, la tarjeta muestra además uno de estos avisos:

| Situación | Etiqueta | Aviso y acción |
|---|---|---|
| La próxima cita que agende incluirá el servicio gratis | **Recompensa disponible** | **Tu próxima cita incluye un servicio gratis**, con el botón **Agendar cita**. |
| Ya tiene una cita con recompensa pendiente | **Cita de recompensa abierta** | **Ya tienes una cita de recompensa abierta**, con el botón **Ver mis citas**. |

El avance se actualiza al abrir la página y al volver a la ventana del navegador.

**Consulta del avance (personal)**

La recepción y la gerencia consultan el avance en la columna **Servicios** de la lista de **Clientes**. Cada cliente muestra su conteo frente a la meta (por ejemplo, **4/6**) con una **barra de progreso**. Cuando corresponde, se agrega una de estas etiquetas:

| Etiqueta | Qué significa |
|---|---|
| **Próxima cita con servicio gratis** | La siguiente cita que se agende para el cliente incluirá la recompensa. |
| **Recompensa agendada** | El cliente ya tiene una cita con recompensa pendiente. |

**La recompensa al agendar**

Cuando corresponde la recompensa, el resumen **Información de la cita** lo anticipa **antes de confirmar**. El cliente lo ve al agendar para sí mismo; el personal, al seleccionar a un cliente registrado, tanto en una cita con fecha como en un servicio sin cita. El resumen muestra:

- El aviso **«Esta cita incluye un servicio gratis»**, con el nombre del servicio gratuito y el importe que se descuenta. Si aún no se han elegido servicios, indica que se seleccione al menos uno para ver el descuento.
- El servicio gratuito con su precio **tachado** y la palabra **Gratis**.
- El **Total a pagar**, junto al total original tachado.

Al confirmar, se abre la ventana **Cita agendada** (o **Servicio sin cita registrado**) con el servicio gratuito, el total a pagar y los datos de la cita. Desde ella se puede ir al listado de citas (**Ver mis citas** para el cliente, **Ver citas** para el personal) o registrar otra (**Agendar otra** o **Registrar otro**).

> **Nota:** lo que se muestra antes de confirmar es una **vista previa**; la recompensa se decide al crear la cita. Si la situación del cliente cambió en ese intervalo (por ejemplo, porque se le agendó otra cita que ya usa la recompensa), la ventana de confirmación avisa que la cita **se registró sin servicio gratis**.

**Cómo identificar una cita con recompensa**

| Dónde | Qué se muestra |
|---|---|
| **Listado de citas** | Una **estrella** junto a los servicios, con la descripción **Incluye un servicio gratis**. |
| **Detalle de la cita** | La etiqueta **Incluye un servicio gratis**, el servicio gratuito marcado como **Gratis** (con su precio tachado) y el **Total a pagar** junto al total original tachado. |
| **Ventana de edición** | El servicio gratuito y el total a pagar. Al cambiar los servicios se actualizan antes de guardar y, si cambia el importe, se muestra también el anterior. |
| **Ventana de cancelación** | El **Total a pagar** y el aviso de que la recompensa se conserva. |

**Participación de cada perfil**

| Perfil | Qué puede hacer |
|---|---|
| **Cliente** | Consultar su avance en **Mi Perfil**, ver antes de confirmar cuál servicio será gratis y cuánto pagará, e identificar sus citas con recompensa. |
| **Recepcionista** | Consultar el avance de los clientes en la lista de **Clientes** y agendar con recompensa a nombre de un cliente registrado, en su sucursal. Puede marcar *Ausencia* manualmente. |
| **Gerente / Asistente** | Consultar el avance de los clientes en la lista de **Clientes** y agendar con recompensa a nombre de un cliente registrado, en las sucursales a su cargo. |

📷 **[Apoyo visual pendiente — Figura 4.7-1: tarjeta «Programa de lealtad» en Mi Perfil del cliente, con una recompensa disponible]**

📷 **[Apoyo visual pendiente — Figura 4.7-2: columna «Servicios» de la lista de Clientes, con la barra de progreso y sus etiquetas]**

📷 **[Apoyo visual pendiente — Figura 4.7-3: resumen «Información de la cita» con el servicio gratuito antes de confirmar]**

📷 **[Apoyo visual pendiente — Figura 4.7-4: detalle de una cita con la etiqueta «Incluye un servicio gratis» y el total a pagar]**

**Mensajes del sistema relacionados**

| Mensaje | Dónde aparece | Qué significa |
|---|---|---|
| «Esta cita incluye un servicio gratis: *servicio*» | Resumen al agendar y ventana de confirmación | La cita lleva la recompensa; se indica el servicio gratuito y su importe. |
| «Tu estado de lealtad cambió antes de confirmar, por lo que esta cita se registró sin servicio gratis.» | Ventana de confirmación (cliente) | La recompensa ya no correspondía al crear la cita, que se agendó como cita normal. |
| «El estado de lealtad del cliente cambió antes de confirmar, por lo que esta cita se registró sin servicio gratis.» | Ventana de confirmación (personal) | Igual que el anterior, visto por el personal. |
| «Conservas tu servicio gratis: se aplicará a la próxima cita que agendes.» | Al cancelar una cita con recompensa (cliente) | La cancelación no hace perder la recompensa. |
| «El cliente conserva su servicio gratis: se aplicará a la próxima cita que agende.» | Al cancelar una cita con recompensa (personal) | Igual que el anterior, visto por el personal. |
| «Al confirmar, el cliente perderá el servicio gratis y todo el progreso acumulado: su contador de lealtad volverá a 0.» | Al marcar inasistencia en una cita con recompensa | La ausencia hace perder la recompensa y todo el avance. |
| «No se pudo cargar tu progreso de lealtad. Intenta de nuevo.» | Tarjeta **Programa de lealtad** de **Mi Perfil** | Falló la consulta del avance; presione **Reintentar**. |

**Recomendaciones de uso**

- **Para el cliente:** si no podrá asistir a una cita con recompensa, **cancélela con anticipación** (8 horas o más) en lugar de faltar: al cancelar conserva la recompensa; al no presentarse la pierde junto con todo su avance.
- **Para el cliente:** si tiene una cita con recompensa abierta, las demás citas que agende serán normales hasta que esa se complete.
- **Para el personal:** antes de marcar *Ausencia* en una cita con recompensa, confirme que el cliente realmente no se presentó, porque la acción no puede revertirse y hace perder la recompensa y el avance.
- **Para el personal:** al agendar a nombre de un cliente, selecciónelo como **cliente registrado**; con un visitante no hay conteo ni recompensa (ver [4.3.1](#431-programación-de-citas)).
- **Para el personal:** si cambia los servicios de una cita con recompensa, recuerde que el servicio gratuito pasa a ser el más barato de la nueva selección; informe al cliente para que el cobro en la barbería sea el correcto.

Para ver cómo agendar una cita, consulte [5.2.1](#521-agendar-una-cita-cliente) y [5.2.2](#522-agendar-una-cita-personal); para la consulta del avance, el apartado [5.7](#57-programa-de-fidelidad).

### 4.8 Generación de reportes administrativos

**Disponible para:** Gerente/Asistente

La plataforma genera un **reporte de desempeño de los barberos** de una sucursal en el periodo que se elija: cuántas citas y servicios tuvieron agendados, cuántos finalizaron y qué pasó con el resto. Se utiliza desde la opción **Reportes** del menú del gerente. Es el único reporte disponible actualmente y **no incluye importes, ingresos ni información de inventario**.

**Cómo funciona**

1. **El gerente indica qué evaluar.** Elige la sucursal y el periodo y, opcionalmente, escribe el nombre o los apellidos de un barbero.
2. **Genera el reporte.** Al presionar **Generar reporte**, el sistema calcula las cifras con la información que las citas tienen en ese momento.
3. **Lo consulta en pantalla.** El resultado incluye un resumen, una gráfica y una tabla con el detalle por barbero.

> **Nota:** el reporte solo se consulta en pantalla: no tiene opción para descargarlo o exportarlo y no se guarda, por lo que al salir de la página es necesario generarlo de nuevo. Si se cambian los datos del formulario, los resultados no se actualizan hasta presionar otra vez **Generar reporte**.

**Datos del reporte**

| Dato | ¿Obligatorio? | Observaciones |
|---|---|---|
| **Sucursal a evaluar** | Sí | Solo se ofrecen las sucursales **a cargo del gerente**, incluidas las inactivas (señaladas con **(inactiva)**), que conservan su historial. Si tiene una sola, aparece ya seleccionada. |
| **Fecha de inicio** | Sí | En formato dd/mm/aaaa; se puede escribir o elegir en el calendario. Al abrir la página se propone el **primer día del mes en curso**. |
| **Fecha de fin** | Sí | Mismo formato. Al abrir la página se propone el **día de hoy**. Debe ser igual o posterior a la fecha de inicio. |
| **Nombre(s) del barbero** | No | Hasta 100 caracteres. |
| **Apellido(s) del barbero** | No | Hasta 100 caracteres. |

- Las **dos fechas se incluyen** en el periodo. Se puede evaluar un solo día usando la misma fecha de inicio y de fin, y se admiten fechas pasadas o futuras.
- Si el nombre y los apellidos se dejan **vacíos**, se evalúa a **todos los barberos** de la sucursal.

**Búsqueda de barberos por nombre**

- No distingue mayúsculas ni acentos: *jose* encuentra a *José*.
- Coincide con el **inicio de cualquier palabra**: *juan* o *carlos* encuentran a *Juan Carlos*, pero *ana* no encuentra a *Mariana*.
- Si se llenan los dos campos, el barbero debe coincidir **con ambos**.
- Si varios barberos coinciden, el reporte los incluye a todos.

**Qué barberos incluye el reporte**

| Situación del barbero | ¿Aparece? |
|---|---|
| Activo y asignado a la sucursal evaluada | Sí, aunque no tenga citas en el periodo. |
| Dado de baja y asignado a la sucursal evaluada | Solo si tuvo citas en el periodo; se identifica como **Inactivo**. |
| Reasignado a otra sucursal **a cargo del mismo gerente** | Solo si tuvo citas en la sucursal evaluada durante el periodo. Se cuentan únicamente las de esa sucursal. |
| Asignado actualmente a una sucursal que **no está a cargo del gerente** | No aparece y sus citas no se suman a los totales, aunque haya trabajado en la sucursal durante el periodo. |

Si se busca por nombre, estas reglas se aplican a los barberos que coinciden con la búsqueda.

**Cómo se cuentan las citas y los servicios**

- Cada cita cuenta en la **fecha para la que está programada**, no en la fecha en que se creó. Una cita reagendada cuenta en su nueva fecha.
- Se consideran **agendadas** todas las citas del periodo, **sin importar su estado**: incluye las canceladas, las ausencias y las que aún no se atienden.
- Se consideran **finalizadas** únicamente las que tienen estado **Completada** (ver [4.3.3](#433-estado-y-progreso-de-la-cita)).
- Las **citas y los servicios se cuentan por separado**: una cita con tres servicios suma 1 cita y 3 servicios.
- Los servicios sin cita (*walk-in*), las citas de visitantes y las citas con recompensa del programa de fidelidad (incluido su servicio gratuito) se cuentan igual que las demás.
- El **porcentaje de servicios finalizados** es la parte de los servicios agendados que se finalizó, con un decimal. Por ejemplo, 5 finalizados de 8 agendados equivalen a **62.5 %**. Las cancelaciones, las ausencias y las citas pendientes forman parte de los agendados, por lo que reducen el porcentaje.
- El porcentaje general se calcula **sobre la suma de los servicios** de los barberos evaluados; no es el promedio de sus porcentajes individuales.

> **Nota:** las cifras reflejan el estado de las citas al momento de generar el reporte. En un periodo que incluya citas aún pendientes, un reporte generado más tarde puede mostrar resultados distintos.

**Qué muestra el reporte**

En la parte superior se indica la **sucursal** y el **periodo** evaluados, seguidos del resumen de los barberos incluidos:

| Indicador | Qué muestra |
|---|---|
| **Servicios finalizados** | Cantidad de servicios finalizados y de cuántos agendados. |
| **Porcentaje de servicios finalizados** | El porcentaje general, acompañado de una barra de avance. |
| **Citas finalizadas** | Cantidad de citas finalizadas y de cuántas agendadas. |
| **Barberos evaluados** | Número de barberos incluidos en el reporte. |

Después aparece el apartado **¿Qué pasó con los servicios agendados?**, que clasifica los servicios según su resultado:

| Resultado | Estado de las citas que incluye |
|---|---|
| **Finalizados** | Completada |
| **Pendientes** | Agendada, Reagendada o Iniciada |
| **Cancelados** | Cancelada |
| **Inasistencias** | Ausencia |

Estos datos pueden verse de dos formas:

- **Gráfica:** una gráfica circular con el total de servicios agendados al centro, acompañada de la cantidad y el porcentaje de cada resultado. Al señalar un segmento o un resultado de la lista, el centro muestra su detalle. Cuando hay más de un barbero con servicios agendados, se puede elegir entre **Todos los barberos** o uno en particular; esta selección solo afecta a la gráfica. Los barberos sin servicios agendados no figuran en la lista.
- **Tabla:** una fila por cada barbero evaluado, con sus servicios por resultado y sus servicios **Agendados**, además de una fila de **Total**.

Al final se muestra el **detalle por barbero**, ordenado por nombre y con **10 barberos por página**:

| Columna | Contenido |
|---|---|
| **ID** | Número consecutivo del barbero dentro del reporte. |
| **Nombre(s)** y **Apellido(s)** | Nombre del barbero, con la etiqueta **Inactivo** si fue dado de baja. |
| **Correo electrónico** | Correo registrado del barbero. |
| **Sucursal asignada** | Sucursal a la que pertenece **actualmente**; puede ser distinta de la evaluada si fue reasignado. |
| **Citas finalizadas** | Citas finalizadas y de cuántas agendadas. |
| **Servicios finalizados** | Servicios finalizados y de cuántos agendados. |
| **% finalizados** | Porcentaje de servicios finalizados. Muestra **—** si el barbero no tuvo servicios agendados, lo que no equivale a 0 %. |

**Quién puede usarla**

| Perfil | Acceso |
|---|---|
| **Gerente / Asistente** | Genera reportes únicamente de las sucursales a su cargo. Cada reporte evalúa **una sucursal**. |
| **Recepcionista** y **Cliente** | No cuentan con esta función; no aparece en su menú. |

📷 **[Apoyo visual pendiente — Figura 4.8-1: página Reportes con el formulario para generar el reporte]**

📷 **[Apoyo visual pendiente — Figura 4.8-2: resumen del reporte y gráfica «¿Qué pasó con los servicios agendados?»]**

📷 **[Apoyo visual pendiente — Figura 4.8-3: vista de tabla de los servicios por resultado]**

📷 **[Apoyo visual pendiente — Figura 4.8-4: tabla con el detalle por barbero]**

**Errores frecuentes y cómo resolverlos**

| Mensaje o situación | Causa probable | Qué hacer |
|---|---|---|
| **«Aún no has generado un reporte.»** | Todavía no se ha solicitado ninguno | No es un error: complete los datos y presione **Generar reporte** |
| **«Selecciona la sucursal a evaluar.»** | No se eligió una sucursal | Elija una sucursal de la lista |
| **«La fecha de inicio es obligatoria.»** o **«La fecha de fin es obligatoria.»** | Falta una de las fechas | Indique ambas fechas |
| **«Fecha no válida (dd/mm/aaaa).»** | La fecha está incompleta, tiene otro formato o no existe | Escríbala como dd/mm/aaaa o elíjala en el calendario |
| **«El rango de fechas proporcionado no es válido.»** | La fecha de fin es anterior a la de inicio | Corrija las fechas |
| **«No hay datos suficientes para generar el reporte en el rango de fechas indicado.»** | Los barberos evaluados no tienen ningún servicio finalizado en el periodo, aunque puedan tener citas agendadas | Amplíe el periodo o revise la sucursal y el nombre indicados |
| **«No se encontraron barberos con los datos proporcionados en esta sucursal.»** | Ningún barbero de la sucursal coincide con el nombre o los apellidos | Revise cómo están escritos o deje ambos campos vacíos |
| **«No cuenta con permisos para generar reportes de esta sucursal.»** | La sucursal no está a cargo del gerente | Recargue la página para actualizar la lista de sucursales |
| **«No tienes sucursales a tu cargo para generar reportes.»** | La cuenta no tiene sucursales asignadas | Verifique la asignación de sucursales con el administrador del sistema |
| **«No se pudieron cargar las sucursales. Intenta de nuevo.»** | Falló la consulta de las sucursales | Presione **Reintentar** |
| **«No se pudo conectar con el servidor. Intenta de nuevo.»** | No hay conexión con el servidor | Revise su conexión y presione **Generar reporte** otra vez |
| **«No se pudo generar el reporte. Intenta de nuevo.»** | Falla temporal del sistema | Intente de nuevo en unos minutos |

**Recomendaciones de uso**

- Para **comparar barberos**, deje vacíos el nombre y los apellidos.
- Para **evaluar el desempeño**, elija periodos ya concluidos. El periodo propuesto llega hasta hoy, por lo que puede incluir citas del día que aún estén pendientes y reduzcan el porcentaje.
- **Interprete el porcentaje junto con la gráfica:** un valor bajo puede deberse a cancelaciones, ausencias o citas pendientes.
- **Considere la cantidad de servicios** al comparar porcentajes: no representa lo mismo un resultado basado en pocos servicios que uno basado en muchos.
- Si necesita conservar las cifras, regístrelas antes de salir de la página, junto con la fecha en que generó el reporte.

Para ver el procedimiento paso a paso, consulte [5.8](#58-generación-de-reportes-administrativos).

### 4.9 Funcionalidades en desarrollo

Funcionalidades contempladas que aún no están disponibles en el sistema:

- Gestión de niveles de stock mínimo de insumos.
- Control de movimientos de inventario (entradas y salidas).
- Página dedicada al historial del cliente para el personal (recepcionista y gerente/asistente); ver [4.5](#45-historial-del-cliente).

*(por desarrollar: descripción de cada una según sus casos de uso.)*

---

## 5. Instrucciones de uso

Esta sección presenta los procedimientos paso a paso para cada funcionalidad descrita en la sección 4.

<!--
Cada procedimiento (5.2.x a 5.8) incluye, dentro de su propia subsección y sin encabezados dedicados:
  - Apoyo visual (capturas de pantalla, diagramas)
  - Errores frecuentes y cómo resolverlos
  - Recomendaciones de uso
-->

### 5.1 Navegación general

**Perfil:** Cliente · Recepcionista · Gerente/Asistente. Después de iniciar sesión (ver [3.3](#33-proceso-de-inicio-de-sesión)), todas las pantallas se abren desde el **menú de navegación**. Cada perfil tiene su propio menú y solo muestra las opciones que le corresponden.

**Pantalla que se abre al iniciar sesión**

| Perfil | Opción del menú que se abre |
|---|---|
| Cliente | **Agendar Cita** |
| Recepcionista | **Agendar Cita**, aunque en su menú aparece primero **Citas** |
| Gerente / Asistente | **Personal** |

**Partes del menú de navegación**

En una computadora con la ventana amplia, el menú permanece fijo en el costado izquierdo. Para teléfonos, tabletas y ventanas angostas, consulte *Menú en teléfonos y tabletas*, más adelante en este apartado.

| Parte | Ubicación y función |
|---|---|
| Logotipo y saludo | En la parte superior. Muestra *Bienvenido, nombre* o *Bienvenida, nombre*. El logotipo no es un botón. |
| Opciones | En el centro. Presione una para abrir su pantalla. La opción de la sección en la que se encuentra aparece **resaltada**, incluso en sus pantallas secundarias. Si no caben todas, desplace la lista. |
| **Cerrar sesión** | Al final del menú. Pide confirmación antes de cerrar la sesión (ver [3.5](#35-cierre-de-sesión)). |

> 📷 **[Apoyo visual pendiente — Figura 5.1-A]** Menús de navegación del cliente, del recepcionista y del gerente, cada uno con el saludo, una opción resaltada y *Cerrar sesión*.

**Menú del cliente**

| Opción | Para qué sirve | Apartado |
|---|---|---|
| **Agendar Cita** | Reservar una cita. | [5.2.1](#521-agendar-una-cita-cliente) |
| **Mis Citas** | Consultar sus citas, abrir su detalle y, cuando las reglas lo permiten, modificarlas o cancelarlas. | [5.2.3](#523-consultar-y-filtrar-citas) a [5.2.5](#525-cancelar-una-cita) |
| **Recomendación de corte** | Obtener sugerencias de corte a partir de una fotografía y consultar las recomendaciones anteriores. | [5.3](#53-obtener-una-recomendación-de-corte) |
| **Mi Perfil** | Consultar y actualizar sus datos, cambiar la contraseña, ver su avance en el programa de fidelidad, cerrar sesión o eliminar la cuenta. | [5.5](#55-mi-perfil) y [5.7](#57-programa-de-fidelidad) |
| **Recordatorios** | Vincular Telegram para recibir los avisos de sus citas. | [5.4](#54-recordatorios) |

**Menú del recepcionista**

| Opción | Para qué sirve | Apartado |
|---|---|---|
| **Citas** | Consultar y gestionar las citas, y registrar la llegada de los clientes. | [5.2.3](#523-consultar-y-filtrar-citas) a [5.2.8](#528-seguimiento-de-estados) |
| **Agendar Cita** | Agendar a nombre de un cliente o registrar un servicio sin cita. | [5.2.2](#522-agendar-una-cita-personal) y [5.2.7](#527-registrar-un-servicio-sin-cita) |
| **Clientes** | Administrar a los clientes y consultar su avance de fidelidad. | [6.7](#67-clientes) y [5.7](#57-programa-de-fidelidad) |
| **Inventario** | Abrir los catálogos de insumos y sus categorías. | [6.8](#68-categorías-de-insumos) y [6.9](#69-insumos) |
| **Servicios** | Consultar los servicios y sus categorías, sin modificarlos. | [6.4](#64-categorías-de-servicios) y [6.5](#65-servicios) |

**Menú del gerente o asistente**

| Opción | Para qué sirve | Apartado |
|---|---|---|
| **Personal** | Administrar barberos y recepcionistas. | [6.6](#66-personal) |
| **Clientes** | Administrar a los clientes y consultar su avance de fidelidad. | [6.7](#67-clientes) y [5.7](#57-programa-de-fidelidad) |
| **Citas** | Consultar y gestionar las citas, y registrar la llegada de los clientes. | [5.2.3](#523-consultar-y-filtrar-citas) a [5.2.8](#528-seguimiento-de-estados) |
| **Agendar Cita** | Agendar a nombre de un cliente o registrar un servicio sin cita. | [5.2.2](#522-agendar-una-cita-personal) y [5.2.7](#527-registrar-un-servicio-sin-cita) |
| **Inventario** | Abrir los catálogos de insumos y sus categorías. | [6.8](#68-categorías-de-insumos) y [6.9](#69-insumos) |
| **Gestión** | Abrir los catálogos de sucursales, turnos, servicios, categorías de servicios y estilos de corte. | [6. Administración de catálogos](#6-administración-de-catálogos) |
| **Reportes** | Generar reportes del desempeño de los barberos. | [5.8](#58-generación-de-reportes-administrativos) |

**Opciones con pantallas secundarias**

**Gestión**, **Inventario** y **Servicios** no abren directamente un catálogo: primero muestran una tarjeta por cada pantalla disponible.

| Opción | Perfil | Tarjetas |
|---|---|---|
| **Gestión** | Gerente / Asistente | **Sucursales**, **Turnos**, **Servicios ofrecidos**, **Categorías de servicios** y **Estilos de corte** |
| **Inventario** | Gerente / Asistente · Recepcionista | **Suministros** y **Categorías de suministros** |
| **Servicios** | Recepcionista | **Servicios ofrecidos** y **Categorías de servicios** |

1. En el menú de navegación, presione **Gestión**, **Inventario** o **Servicios**.
2. Presione la tarjeta de la pantalla que necesita.
3. Para regresar a las tarjetas, presione el enlace **Volver a Gestión**, **Volver a Inventario** o **Volver a Servicios**, en la parte superior de la pantalla. También puede presionar de nuevo la opción en el menú.

En **Mis Citas**, el detalle de una cita funciona de forma similar: para regresar al listado, el cliente presiona **Volver a mis citas**.

> **Nota:** la pantalla *Inventario* menciona **existencias**, pero el control de existencias aún no está disponible (ver [4.9](#49-funcionalidades-en-desarrollo)).

> 📷 **[Apoyo visual pendiente — Figura 5.1-B]** Una pantalla secundaria (por ejemplo, *Turnos*) con el enlace *Volver a Gestión* señalado y la opción *Gestión* resaltada en el menú.

**Menú en teléfonos y tabletas**

Cuando la ventana mide **menos de 1024 píxeles de ancho**, el menú permanece oculto. Esto ocurre en teléfonos y en muchas tabletas, y también puede ocurrir en una computadora si reduce la ventana o amplía mucho el zoom del navegador. En una tableta con una pantalla suficientemente ancha, por ejemplo en posición horizontal, el menú puede aparecer fijo; en ese caso no verá el botón ☰ ni necesita usarlo.

1. Presione el botón redondo con el ícono **☰**, en la esquina superior izquierda. El menú aparece desde la izquierda y el resto de la pantalla se oscurece.
2. Presione la opción que necesita. La pantalla se abre y el menú **se cierra automáticamente**.
3. Para cerrar el menú sin cambiar de pantalla, presione el botón con la **X**, que ocupa el lugar del ☰, o toque la zona oscurecida.

Para salir del sistema, abra el menú y presione **Cerrar sesión**. El menú se cierra y aparece la ventana de confirmación.

> 📷 **[Apoyo visual pendiente — Figura 5.1-C]** Vista en un teléfono: pantalla con el botón ☰ y la misma pantalla con el menú abierto, el botón **X** y el fondo oscurecido.

**Al cambiar de pantalla**

- **Lo que no haya guardado o confirmado se pierde sin aviso.** Por ejemplo, una cita capturada a medias: al regresar tendrá que elegir de nuevo sus datos.
- **Las búsquedas y los filtros no se conservan.** Al volver a una pantalla, aparecen con sus valores iniciales.
- **Un reporte generado no permanece en pantalla.** Si sale de **Reportes** y regresa, genérelo de nuevo.
- Si está en **Registrar servicio sin cita**, la opción **Agendar Cita** del menú lo regresa al agendado con fecha y descarta lo capturado.
- Puede usar el botón **Atrás** del navegador para volver a la pantalla anterior, pero no recupera los datos sin guardar.

Para conocer qué ocurre si escribe la dirección de una pantalla que no existe o que corresponde a otro perfil, consulte *Control de acceso por perfil* en el apartado [3.3](#33-proceso-de-inicio-de-sesión).

**Errores frecuentes y cómo resolverlos**

| Situación o mensaje | Causa probable | Qué hacer |
|---|---|---|
| No aparece el menú de navegación. | La ventana es angosta y el menú está oculto. | Presione el botón **☰**. En una computadora, también puede ampliar la ventana o reducir el zoom. |
| No aparece una opción que otra persona sí tiene. | Cada perfil tiene un menú distinto. | Consulte los menús de este apartado y la matriz de [4.1](#41-panorama-y-matriz-de-funcionalidades-por-perfil). Si la opción corresponde a su perfil, verifique que haya entrado con su propia cuenta. |
| No encuentra *Sucursales*, *Turnos*, *Suministros* u otro catálogo en el menú. | Está dentro de **Gestión**, **Inventario** o **Servicios**. | Abra la opción correspondiente y presione la tarjeta. |
| Al abrir una dirección, el sistema lo regresa a su pantalla de inicio. | La dirección no existe o corresponde a otro perfil. | Use el menú de navegación. |
| Los datos que estaba capturando ya no aparecen. | Cambió de pantalla antes de guardarlos o confirmarlos. | Capture los datos de nuevo y guarde antes de salir. Si no sabe si se guardaron, revise el listado antes de repetir la operación. |
| Aparece **Tu sesión expiró**. | La sesión dejó de ser válida. | Inicie sesión de nuevo (ver [3.4](#34-expiración-de-la-sesión)). |

Si el problema persiste, consulte la sección [7. Soporte técnico](#7-soporte-técnico).

**Recomendaciones de uso**

- **Guarde o confirme antes de cambiar de pantalla.**
- **Muévase con el menú y los enlaces «Volver a…»**; no es necesario escribir direcciones.
- **Compruebe la opción resaltada** para saber en qué sección se encuentra.
- **Cierre la sesión** al terminar, sobre todo en un equipo compartido (ver [3.5](#35-cierre-de-sesión)).

### 5.2 Citas

#### 5.2.1 Agendar una cita (cliente)

**Perfil:** Cliente. Para conocer las reglas que rigen la programación (disponibilidad, anticipación, duración), consulte el apartado [4.3.1](#431-programación-de-citas).

> 📷 **[Apoyo visual pendiente — Figura 5.2.1-A]** Pantalla *Agendar Cita* del cliente al ingresar: formulario con los campos *Sucursal* y *Servicio*, y el mensaje *«Selecciona una sucursal y al menos un servicio para ver la disponibilidad»*.

**Procedimiento**

1. En el menú de navegación, presione **Agendar Cita**. En teléfonos y tabletas, abra primero el menú ☰.
2. En **Sucursal**, abra la lista y seleccione el local donde desea ser atendido.
3. En **Servicio**, seleccione el servicio que desea. Cada opción muestra su nombre, su duración y su precio (con el formato *nombre · duración · precio*).
4. Si desea más de un servicio, presione **Añadir otro servicio** y elija el siguiente. Repita para cada servicio adicional.
   - El botón *Añadir otro servicio* se habilita hasta que el servicio anterior haya sido elegido.
   - Un servicio ya elegido no se vuelve a ofrecer en las demás filas.
   - Para quitar un servicio adicional, presione la **X** que aparece a la derecha de su fila.
5. Al elegir la sucursal y al menos un servicio, aparece el **calendario de disponibilidad**. Los días se muestran con los siguientes colores:

   | Indicador | Significado |
   |---|---|
   | **Disponible** (turquesa) | El día tiene horarios libres; puede seleccionarlo. |
   | **No disponible** (rosa) | El día ya no tiene horarios libres para los servicios elegidos. |
   | **Día inhábil / pasado** (rayado) | Días anteriores a hoy, días con más de 30 días de anticipación y domingos. No se pueden seleccionar. |
   | **Seleccionado** (dorado) | El día que eligió. |

   Use las flechas **Mes anterior** y **Mes siguiente** para cambiar de mes.

6. Presione un día **disponible**. Se abrirá la ventana **Horarios disponibles** con la fecha elegida.
7. Los horarios aparecen agrupados por barbero. Presione el nombre de un barbero para **desplegar** sus horarios (junto a su nombre se indica cuántos tiene libres).
8. Presione la hora que prefiera; quedará resaltada.
9. Presione **Seleccionar horario**. La ventana se cierra y los datos se reflejan en el panel **Información de la cita**.
10. Revise el panel **Información de la cita**: sucursal, fecha, horario con el nombre del barbero, servicios elegidos, **precio total** y **duración total**.
    - Si le corresponde la **recompensa del programa de fidelidad**, el panel muestra el aviso **«Esta cita incluye un servicio gratis»**, el servicio gratuito marcado como **Gratis** y el **Total a pagar** (ver [4.7](#47-programa-de-fidelidad)). No necesita activar nada.
11. Presione **Agendar Cita**. El botón se habilita solo cuando ya eligió sucursal, servicio y horario.
12. Si todo es correcto, la cita queda con estado *Agendada* y ocurre lo siguiente:
    - **Cita sin recompensa:** el sistema muestra el aviso **«Cita agendada correctamente»** y lo lleva a **Mis Citas**.
    - **Cita con recompensa:** se abre la ventana **Cita agendada**, con el servicio gratuito, el total a pagar y los datos de la cita. Presione **Ver mis citas** para ir al listado, o **Agendar otra** para volver al formulario vacío. Cerrar la ventana tiene el mismo efecto que **Agendar otra**; la cita ya quedó registrada.

> 📷 **[Apoyo visual pendiente — Figura 5.2.1-B]** Calendario de disponibilidad con la leyenda de colores y el día seleccionado.
>
> 📷 **[Apoyo visual pendiente — Figura 5.2.1-C]** Ventana *Horarios disponibles* con un barbero desplegado y un horario seleccionado.
>
> 📷 **[Apoyo visual pendiente — Figura 5.2.1-D]** Panel *Información de la cita* completo y botón *Agendar Cita*; aviso de confirmación en *Mis Citas*.
>
> 📷 **[Apoyo visual pendiente — Figura 5.2.1-E]** Ventana *Cita agendada* de una cita con recompensa, con el servicio gratuito y el total a pagar.

**Cómo hacer cambios antes de confirmar**

- Si cambia la **sucursal** o modifica los **servicios**, la fecha y el horario elegidos se descartan, porque la disponibilidad depende de ambos datos. Vuelva a elegir el día y el horario.
- Para elegir otro horario, presione de nuevo el día en el calendario.
- El botón **Cancelar** deja el formulario como al entrar a la pantalla (sin sucursal, servicio, fecha ni horario). No cancela ninguna cita ya agendada.

**Errores frecuentes y cómo resolverlos**

| Situación o mensaje | Causa | Qué hacer |
|---|---|---|
| *Selecciona una sucursal y al menos un servicio para ver la disponibilidad.* | Aún no se elige sucursal o servicio, por lo que no se muestra el calendario. | Elija ambos datos. |
| El botón **Agendar Cita** aparece deshabilitado. | Falta sucursal, servicio u horario confirmado. | Complete los datos que falten. Recuerde presionar **Seleccionar horario** después de elegir la hora. |
| El día no se puede seleccionar. | Es un día pasado, domingo, está fuera de los 30 días de anticipación, o ya no tiene horarios libres (rosa). | Elija otro día disponible (turquesa). |
| *No hay horarios disponibles para esta fecha. Prueba con otro día.* | El día se llenó mientras revisaba el calendario. | Cierre la ventana y elija otro día. |
| *No se pudieron cargar los horarios disponibles. Intenta de nuevo.* | Falla de conexión o del servidor al consultar la disponibilidad. | Verifique su conexión a internet, cierre la ventana y vuelva a presionar el día. |
| *El horario seleccionado ya no está disponible. Elige otro.* | Otra persona reservó ese horario antes de que usted confirmara. | La ventana de horarios se reabre ya actualizada; elija otro horario y confirme de nuevo. |
| *La sucursal o el servicio seleccionado no existe.* | La sucursal o el servicio fue dado de baja mientras usted agendaba. | Recargue la página y vuelva a elegir. |
| *No se pudo agendar la cita. Intenta de nuevo.* | Error inesperado o falla de conexión. | Revise su conexión e intente de nuevo. Antes de repetir, consulte **Mis Citas** para confirmar que la cita no se haya creado. |
| *Tu estado de lealtad cambió antes de confirmar, por lo que esta cita se registró sin servicio gratis.* | La recompensa que mostraba el resumen ya no correspondía al crear la cita. | La cita **sí quedó agendada**, sin descuento. Consulte su avance en **Mi Perfil** y sus citas en **Mis Citas** (ver [4.7](#47-programa-de-fidelidad)). |
| El sistema le pide iniciar sesión nuevamente. | La sesión expiró. | Inicie sesión (ver [3.4](#34-expiración-de-la-sesión)) y repita el procedimiento. |

Si el problema persiste, consulte la sección [7. Soporte técnico](#7-soporte-técnico).

**Recomendaciones de uso**

- **Elija primero los servicios y después el día.** Los horarios dependen de la duración total; un servicio adicional puede eliminar horarios que antes aparecían.
- **Revise la duración total** en el panel de resumen para planear su tiempo en la barbería.
- **Reserve con anticipación**: los horarios libres de un día disminuyen conforme otros clientes reservan. Puede agendar hasta con 30 días de anticipación.
- **Confirme en Mis Citas** que su cita aparece con estado *Agendada* antes de cerrar la sesión.
- Si no puede asistir, **cancele o reprograme con al menos 8 horas de anticipación**: después de ese plazo el cliente ya no puede modificar la cita por sí mismo (ver [5.2.4](#524-editar-o-reprogramar-una-cita) y [5.2.5](#525-cancelar-una-cita)).
- Recuerde que el **pago se realiza en la barbería**; el sistema no cobra al agendar.

#### 5.2.2 Agendar una cita (personal)

**Perfil:** Recepcionista · Gerente/Asistente. Para conocer las reglas que rigen la programación, consulte el apartado [4.3.1](#431-programación-de-citas). Este procedimiento es el mismo que el del cliente ([5.2.1](#521-agendar-una-cita-cliente)), con un paso adicional: **indicar a nombre de quién se agenda la cita**.

> 📷 **[Apoyo visual pendiente — Figura 5.2.2-A]** Pantalla *Agendar Cita* del personal, con los botones *Cliente registrado* y *Visitante* bajo la sección *Cliente*.

**Procedimiento**

1. En el menú de navegación, presione **Agendar Cita**.
2. En **Sucursal**, seleccione el local:
   - El **recepcionista** solo puede agendar en **su sucursal**, que aparece ya seleccionada.
   - El **gerente o asistente** puede elegir cualquiera de las **sucursales a su cargo**.
3. En **Servicio**, seleccione el servicio solicitado por el cliente. Si requiere más de uno, use **Añadir otro servicio** (y la **X** para quitar uno), igual que en el procedimiento del cliente.
4. En la sección **Cliente**, elija el tipo de cliente presionando uno de los dos botones:

   **Opción A — Cliente registrado**

   1. Presione **Cliente registrado**.
   2. En **Buscar cliente**, escriba el nombre, apellido o correo electrónico. Los resultados se actualizan mientras escribe.
   3. Presione el cliente correcto en la lista de resultados (se muestran su nombre completo y su correo). Quedará indicado en **Cliente seleccionado**.
   4. Si eligió a la persona equivocada, presione la **X** de *Cliente seleccionado* para deseleccionarla y volver a buscar.

   **Opción B — Visitante** (persona sin cuenta)

   1. Presione **Visitante**.
   2. En **Nombre del visitante**, escriba el nombre completo (máximo 100 caracteres).

   > Al cambiar de una opción a otra, lo escrito en la opción anterior se borra para no mezclar datos.

5. Con la sucursal y los servicios elegidos, aparece el **calendario de disponibilidad**. Presione un día **disponible** (turquesa).
6. En la ventana **Horarios disponibles**, despliegue al barbero que atenderá, presione la hora deseada y presione **Seleccionar horario**.
7. Revise el panel **Información de la cita**: ahora incluye el **cliente** (si es visitante se muestra con la leyenda *(visitante)*), la sucursal, la fecha, el horario con el barbero, los servicios, el precio total y la duración total.
   - Si al cliente registrado le corresponde la **recompensa del programa de fidelidad**, el panel muestra el aviso **«Esta cita incluye un servicio gratis»**, el servicio gratuito marcado como **Gratis** y el **Total a pagar** (ver [4.7](#47-programa-de-fidelidad)). No tiene que activar nada.
8. Presione **Agendar Cita**. El botón se habilita únicamente cuando están completos el cliente, la sucursal, los servicios y el horario.
9. La cita queda con estado *Agendada* y ocurre lo siguiente:
   - **Cita sin recompensa:** el sistema muestra **«Cita agendada correctamente»** y lo lleva al listado **Citas**.
   - **Cita con recompensa:** se abre la ventana **Cita agendada**, con el cliente, el servicio gratuito y el total a pagar. Presione **Ver citas** para ir al listado, o **Agendar otra** para volver al formulario vacío. Cerrar la ventana tiene el mismo efecto que **Agendar otra**; la cita ya quedó registrada.

> 📷 **[Apoyo visual pendiente — Figura 5.2.2-B]** Búsqueda de un cliente registrado: campo *Buscar cliente*, lista de resultados y cliente seleccionado.
>
> 📷 **[Apoyo visual pendiente — Figura 5.2.2-C]** Opción *Visitante* con el campo *Nombre del visitante*.
>
> 📷 **[Apoyo visual pendiente — Figura 5.2.2-D]** Panel *Información de la cita* con el cliente indicado y aviso de confirmación en *Citas*.
>
> 📷 **[Apoyo visual pendiente — Figura 5.2.2-E]** Ventana *Cita agendada* del personal para una cita con recompensa.

**Cómo hacer cambios antes de confirmar**

- Si cambia la **sucursal** o los **servicios**, se descartan la fecha y el horario elegidos; el cliente indicado se conserva.
- El botón **Cancelar** limpia todo el formulario, incluido el cliente. No cancela ninguna cita ya agendada.
- Una vez creada la cita, **no se puede cambiar el cliente ni la sucursal**. Si se equivocó, cancele la cita (ver [5.2.5](#525-cancelar-una-cita)) y agende una nueva.

**Errores frecuentes y cómo resolverlos**

| Situación o mensaje | Causa | Qué hacer |
|---|---|---|
| El botón **Agendar Cita** aparece deshabilitado. | Falta indicar el cliente (o no se eligió un tipo de cliente), la sucursal, el servicio o el horario. | Elija *Cliente registrado* o *Visitante* y complete los datos que falten. Recuerde presionar **Seleccionar horario**. |
| *No se encontraron clientes.* | Ningún cliente coincide con lo escrito. | Revise la ortografía, pruebe solo con el apellido o con el correo. Si el cliente no tiene cuenta, use la opción **Visitante**. |
| *No se pudo buscar clientes. Intenta de nuevo.* | Falla de conexión o del servidor al buscar. | Verifique la conexión y vuelva a escribir la búsqueda. |
| No aparece la sucursal que se busca. | El recepcionista solo ve su propia sucursal; el gerente, solo las que tiene a su cargo. | Si la sucursal es correcta y no aparece, contacte al gerente o a soporte (sección [7](#7-soporte-técnico)). |
| *El horario seleccionado ya no está disponible. Elige otro.* | Otra persona reservó ese horario durante la captura. | La ventana de horarios se reabre actualizada; elija otro horario y confirme de nuevo. |
| *No hay horarios disponibles para esta fecha. Prueba con otro día.* | El día se llenó. | Elija otro día o ajuste los servicios solicitados. |
| *No se pudieron cargar los horarios disponibles. Intenta de nuevo.* | Falla de conexión o del servidor. | Verifique la conexión, cierre la ventana y vuelva a presionar el día. |
| *No se pudo agendar la cita. Intenta de nuevo.* | Error inesperado o falla de conexión. | Revise la conexión e intente de nuevo. Antes de repetir, consulte **Citas** para confirmar que no se haya creado. |
| *El estado de lealtad del cliente cambió antes de confirmar, por lo que esta cita se registró sin servicio gratis.* | La recompensa que mostraba el resumen ya no correspondía al crear la cita. | La cita **sí quedó agendada**, sin descuento. Infórmelo al cliente y revise sus citas pendientes (ver [4.7](#47-programa-de-fidelidad)). |
| El sistema le pide iniciar sesión nuevamente. | La sesión expiró. | Inicie sesión (ver [3.4](#34-expiración-de-la-sesión)) y repita el procedimiento. |

**Recomendaciones de uso**

- **Prefiera «Cliente registrado»** siempre que el cliente tenga cuenta: solo así la cita suma al programa de fidelidad, aparece en su historial y genera recordatorios. Si el cliente aún no tiene cuenta, puede invitarlo a registrarse (ver [3.2](#32-registro-de-un-cliente-nuevo)) y **luego** agendar a su nombre.
- **Recuerde al cliente que active sus recordatorios:** para recibirlos debe vincular Telegram desde la opción **Recordatorios** de su cuenta (ver [4.4](#44-recordatorios-automáticos)).
- **Use «Visitante» solo para personas sin cuenta.** Registre el nombre completo, pues será el único dato de identificación de la cita; una cita de visitante no puede convertirse después en la de un cliente registrado.
- **Verifique al cliente correcto** antes de confirmar: dos personas pueden compartir nombre, así que apóyese en el correo que se muestra en la lista.
- **Confirme los servicios con el cliente** antes de elegir el horario: agregar o quitar servicios después descarta el horario ya seleccionado.
- **Revise la duración total** en el resumen y comuníquela al cliente.
- Si el cliente llega **sin cita**, no utilice este procedimiento; presione **Registrar servicio sin cita**, en la parte superior de esta misma pantalla, y siga el procedimiento del apartado [5.2.7](#527-registrar-un-servicio-sin-cita).
- Recuerde al cliente que el **pago se realiza en la barbería**.

#### 5.2.3 Consultar y filtrar citas

**Perfil:** Cliente · Recepcionista · Gerente/Asistente. Para conocer qué citas ve cada perfil y las reglas de consulta, consulte los apartados [4.3.2](#432-consulta-edición-reprogramación-y-cancelación) y [4.5](#45-historial-del-cliente). El procedimiento del **cliente** (*Mis Citas*) y el del **personal** (*Citas*) son distintos, por lo que se explican por separado.

---

**A. Cliente: consultar mis citas**

> 📷 **[Apoyo visual pendiente — Figura 5.2.3-A]** Pantalla *Mis citas* con las pestañas *Próximas citas*, *Citas pasadas* y *Citas canceladas*, el botón *Filtros* y la tabla de citas.

**Procedimiento**

1. En el menú de navegación, presione **Mis Citas**. En teléfonos y tabletas, abra primero el menú ☰.
2. Se muestra la pestaña **Próximas citas**. Elija la pestaña que desea consultar:
   - **Próximas citas:** citas Agendadas, Reagendadas o Iniciadas que aún no terminan.
   - **Citas pasadas:** citas Completadas, con *Ausencia* o cuyo horario ya terminó.
   - **Citas canceladas:** citas con estado *Cancelada*.

   Junto al nombre de cada pestaña se muestra cuántas citas contiene.
3. Revise la tabla. Cada fila muestra el número de la cita (**#**), la **fecha de servicio** con su horario, los **servicios**, el **barbero** con su sucursal, la fecha en que se **creó** la cita y su **estado**. Una **estrella** junto a los servicios indica que la cita incluye un servicio gratis del programa de fidelidad.
4. Para cambiar el orden, presione el encabezado **Fecha de servicio**: alterna entre la más antigua primero y la más reciente primero.
5. Si hay más de 8 citas en la pestaña, use los controles de **Página anterior**, los números de página y **Página siguiente**, al pie de la tabla. El texto *«Mostrando 1 - 8 de N citas.»* indica qué parte del listado está viendo.
6. Para ver el detalle de una cita, **presione su fila**. Se abre la página **Detalle de la cita** con el estado, la fecha, el horario y la duración, la sucursal, el barbero, los servicios con su precio, el total (en citas con recompensa, el servicio gratuito y el **total a pagar**), las notas y el **seguimiento** de la cita.
7. Para regresar al listado, presione **Volver a mis citas**.

**Cómo filtrar las citas**

1. Presione el botón **Filtros**, a la derecha de las pestañas. Se despliega el panel de filtros.
2. Use uno o más de los filtros disponibles:
   - **Fecha de creación (desde)** y **(hasta):** escriba la fecha en formato **dd/mm/aaaa** (por ejemplo, 05/03/2026). Se muestran las citas que se agendaron dentro de ese rango.
   - **Servicio:** elija un servicio de la lista para ver solo las citas que lo incluyeron.
3. Los filtros se aplican **de inmediato**, sin botón de confirmación. El número en el botón **Filtros** indica cuántos filtros están activos, y los contadores de las pestañas se actualizan.
4. Para quitar todos los filtros, presione **Restablecer filtros**.

> 📷 **[Apoyo visual pendiente — Figura 5.2.3-B]** Panel *Filtros* del cliente con los campos *Fecha de creación* y *Servicio*.
>
> 📷 **[Apoyo visual pendiente — Figura 5.2.3-C]** Página *Detalle de la cita* del cliente, con el seguimiento de la cita.

---

**B. Personal: consultar y filtrar las citas**

> 📷 **[Apoyo visual pendiente — Figura 5.2.3-D]** Pantalla *Citas* del personal con la barra de búsqueda, el botón *Filtros* y la tabla de citas.

**Procedimiento**

1. En el menú de navegación, presione **Citas**.
2. Se muestra el listado de citas con su **fecha de servicio**, **cliente** (con su correo; los visitantes se identifican con la etiqueta *Visitante*), **servicios**, **barbero** con su sucursal, fecha de **creación** y **estado**. Las citas de servicios sin cita incluyen la etiqueta *Walk-in*. Si la cita incluye un servicio gratis del programa de fidelidad, aparece una estrella junto a los servicios.
   - El **recepcionista** ve solo las citas de **su sucursal**.
   - El **gerente o asistente** ve las citas de **todas las sucursales a su cargo**.
3. Mientras no indique fechas, el listado muestra las citas **de hoy a los próximos 30 días**. Para consultar otro periodo, use los filtros de **fecha de servicio** (ver más abajo).
4. Para ubicar a un cliente, escriba su **nombre o correo electrónico** en la barra **Buscar por nombre o correo del cliente…**. La búsqueda se aplica de inmediato y no distingue mayúsculas ni acentos (escribir «jose» encuentra «José»).
5. Para ordenar el listado, presione el encabezado **Fecha de servicio**. Por defecto aparece primero la cita más cercana.
6. El listado se divide en páginas de **10 citas**. Use **Página anterior**, los números de página y **Página siguiente**. El texto *«Mostrando 1 - 10 de N citas.»* indica qué parte está viendo.
7. Para ver el detalle de una cita, **presione su fila**. Se abre la ventana **Detalle de la cita** con la fecha, el horario y la duración, la sucursal, el barbero, el cliente, el total (en citas con recompensa, el **total a pagar**, con el servicio gratuito marcado), los servicios con su precio y duración, el **seguimiento** y las notas. Desde ahí, según el estado y la hora de la cita, el personal puede usar las acciones **Check-in**, **Marcar inasistencia** (solo la recepción), **Editar cita** y **Cancelar cita** (ver [5.2.4](#524-editar-o-reprogramar-una-cita), [5.2.5](#525-cancelar-una-cita) y [5.2.6](#526-registrar-la-llegada-del-cliente-check-in)). Para cerrar la ventana, presione la **X**, haga clic fuera de ella o presione la tecla **Esc**.
8. En la columna **Acciones** del listado aparece el botón **Check-in** de las citas que están dentro de su ventana de registro (de 15 minutos antes a 10 minutos después de la hora de inicio), sin necesidad de abrir el detalle. Los servicios sin cita muestran **Automático**, porque pasan solos al estado *Iniciada* al llegar su hora; las demás citas muestran un guion (—).

**Actualización automática del listado**

*Aplica solo a la pantalla **Citas** del personal. La vista del cliente no se actualiza sola.*

- Mientras la pestaña del navegador esté visible, el listado se vuelve a consultar **cada minuto**. Si la pestaña está oculta (por ejemplo, porque cambió a otra pestaña o minimizó el navegador), la consulta se pausa y se realiza **en cuanto regresa**.
- Así se reflejan los cambios automáticos de estado y los registros hechos por otras personas, sin actualizar la página. Se conservan la búsqueda, los filtros y el orden. Si una cita deja de cumplir los filtros activos, desaparece del listado.
- La ventana **Detalle de la cita** abierta también se actualiza (el estado, los datos y las acciones disponibles), incluso si la cita deja de verse en el listado por los filtros.
- Las ventanas **Editar cita**, **Cancelar cita** y **Confirmar inasistencia** **no** se actualizan solas. Para revisar los datos más recientes, ciérrelas y vuelva a abrir el detalle de la cita.
- Si una actualización automática falla (por ejemplo, por falta de conexión), **no aparece ningún aviso** y se conserva la última información consultada. El sistema vuelve a intentarlo en la siguiente actualización. Para consultar de inmediato, actualice la página.

**Cómo filtrar las citas**

1. Presione el botón **Filtros**, junto a la barra de búsqueda. Se despliega el panel de filtros.
2. Combine los filtros que necesite; todos se aplican **de inmediato**:

   | Filtro | Qué hace |
   |---|---|
   | **Fecha de servicio (desde) / (hasta)** | Define el periodo de las citas que se consultan, en formato **dd/mm/aaaa**. El periodo no puede exceder **1 año**. Si indica solo una de las dos fechas, el sistema completa la otra con el máximo permitido. |
   | **Fecha de creación (desde) / (hasta)** | Muestra las citas que se agendaron dentro de ese rango. |
   | **Sucursal** | Solo para el gerente o asistente con **más de una sucursal**. Limita el listado a la sucursal elegida. |
   | **Servicio** | Muestra las citas que incluyen el servicio elegido. Las opciones corresponden a los servicios presentes en las citas cargadas. |
   | **Estado** | Muestra solo las citas con el estado elegido: *Agendada*, *Reagendada*, *Iniciada*, *Completada*, *Cancelada* o *Ausencia*. |

3. El número en el botón **Filtros** indica cuántos filtros del panel están activos (la búsqueda por nombre no se cuenta, porque está fuera del panel).
4. Para limpiar la búsqueda y todos los filtros, presione **Restablecer filtros**.

**Cómo consultar el historial de un cliente**

El personal no cuenta con una página dedicada al historial de un cliente (ver [4.5](#45-historial-del-cliente)). Para consultarlo: escriba el nombre o correo del cliente en la búsqueda y defina en **Fecha de servicio** un periodo amplio (por ejemplo, desde hace un año hasta hoy). Después, ordene por fecha o filtre por estado.

> 📷 **[Apoyo visual pendiente — Figura 5.2.3-E]** Panel *Filtros* del personal con todos los campos.
>
> 📷 **[Apoyo visual pendiente — Figura 5.2.3-F]** Ventana *Detalle de la cita* del personal con las acciones disponibles.

**Errores frecuentes y cómo resolverlos**

| Situación o mensaje | Causa | Qué hacer |
|---|---|---|
| *No se pudieron cargar tus citas.* (cliente) / *No se pudieron cargar las citas. Intenta de nuevo.* (personal) | Falla de conexión o del servidor. | Presione **Reintentar** o recargue la página. En la vista del personal, el listado también aparece solo cuando una actualización automática logra consultarlo. |
| *No tienes citas próximas.* / *Aún no tienes citas pasadas.* / *No tienes citas canceladas.* | La pestaña no tiene citas. | No es un error: significa que aún no hay citas en esa categoría. |
| *No hay citas que coincidan con los filtros.* (cliente) / *No se encontraron citas con los filtros aplicados.* (personal) | Los filtros o la búsqueda excluyen todas las citas. | Presione **Restablecer filtros** o amplíe los criterios. |
| *No hay citas en este periodo.* (personal) | No hay citas en el periodo consultado y no hay filtros activos. | Cambie el periodo en **Fecha de servicio**. |
| *Usa el formato dd/mm/aaaa* (cliente) / *Fecha no válida (dd/mm/aaaa).* (personal) | La fecha está incompleta o mal escrita. | Escriba día, mes y año completos (por ejemplo, 05/03/2026). |
| *Debe ser posterior a la fecha inicial* (cliente) / *No puede ser anterior a la fecha inicial.* (personal) | La fecha «hasta» es anterior a la fecha «desde». | Corrija el rango. |
| *El rango de fechas no puede exceder 1 año.* (personal) | El periodo de **Fecha de servicio** es mayor a un año. | Reduzca el rango. Consulte por periodos más cortos. |
| La lista no cambia al escribir una fecha. | La fecha aún está incompleta; el sistema conserva la última consulta válida hasta que se completa. | Termine de escribir la fecha en formato dd/mm/aaaa. |
| No se encuentra una cita antigua (cliente). | El cliente consulta aproximadamente los últimos 11 meses. | Las citas más antiguas no se muestran en *Mis Citas*. |
| No se encuentra una cita futura lejana (personal). | Sin fechas, el listado solo muestra de hoy a 30 días. | Defina **Fecha de servicio** para ampliar el periodo. |
| El filtro **Sucursal** no aparece. | Solo se muestra al gerente con más de una sucursal. | No es un error: el recepcionista solo ve su sucursal. |
| El filtro **Servicio** no ofrece un servicio. | La lista contiene solo los servicios de las citas ya cargadas. | Amplíe primero el periodo en **Fecha de servicio**. |

**Recomendaciones de uso**

- **Personal:** para buscar a un cliente, escriba solo una parte del nombre o el correo; la búsqueda encuentra coincidencias parciales y no distingue acentos.
- **Personal:** si busca una cita que no aparece, revise primero el **periodo de fecha de servicio**: por defecto solo se muestran las próximas citas (de hoy a 30 días).
- **Personal:** para ver las citas de la jornada, filtre **Fecha de servicio** con el día de hoy en ambas fechas.
- **Personal:** combine **Estado** con **Fecha de servicio** para tareas concretas, por ejemplo revisar las citas con *Ausencia* de la semana.
- **Personal:** el botón **Check-in** del listado agiliza el registro de llegada; para otras acciones, abra el detalle.
- **Cliente:** use la pestaña **Citas pasadas** para recordar qué servicios recibió y con qué barbero, y **Citas canceladas** para confirmar una cancelación.
- Si el listado no muestra lo esperado, revise los **filtros activos** (el número del botón *Filtros*) y presione **Restablecer filtros**.

#### 5.2.4 Editar o reprogramar una cita

**Perfil:** Cliente · Recepcionista · Gerente/Asistente. Para conocer qué datos pueden modificarse y las reglas que rigen la edición, consulte el apartado [4.3.2](#432-consulta-edición-reprogramación-y-cancelación). La forma de **abrir** la edición cambia según el perfil; la ventana **Editar cita** funciona igual para todos.

**Antes de comenzar**, verifique que la cita cumpla con lo siguiente:

- Su estado es **Agendada** o **Reagendada**.
- Su hora de inicio **aún no ha llegado**.
- **Solo clientes:** faltan **8 horas o más** para la hora de inicio.
- La **sucursal** y el **cliente** no se pueden cambiar. Si necesita modificar alguno, cancele la cita (ver [5.2.5](#525-cancelar-una-cita)) y agende una nueva.
- En los **servicios sin cita** (etiqueta **Walk-in**), tampoco se pueden cambiar la **fecha ni la hora** (ver [5.2.7](#527-registrar-un-servicio-sin-cita)).

---

**A. Cómo abrir la edición (cliente)**

1. En el menú de navegación, presione **Mis Citas**. En teléfonos y tabletas, abra primero el menú ☰.
2. En la pestaña **Próximas citas**, presione la fila de la cita que desea modificar.
3. En la página **Detalle de la cita**, presione **Editar cita**, al final de la página. Se abre la ventana **Editar cita**.

> El botón **Editar cita** solo aparece en citas Agendadas o Reagendadas que aún no empiezan. Si faltan menos de 8 horas, el botón sigue visible, pero la ventana se abre con los campos bloqueados y el mensaje *«No puedes modificar la cita con menos de 8 horas de anticipación.»*

> 📷 **[Apoyo visual pendiente — Figura 5.2.4-A]** Página *Detalle de la cita* del cliente con los botones *Editar cita* y *Cancelar cita*.

**B. Cómo abrir la edición (personal)**

1. En el menú de navegación, presione **Citas**.
2. Ubique la cita con la búsqueda o los filtros (ver [5.2.3](#523-consultar-y-filtrar-citas)). Recuerde que, sin fechas indicadas, el listado muestra de hoy a los próximos 30 días.
3. Presione la fila de la cita. Se abre la ventana **Detalle de la cita**.
4. Presione **Editar cita**. La ventana de detalle se cierra y se abre la ventana **Editar cita**.

> El personal no tiene el límite de 8 horas. Si el botón **Editar cita** no aparece, la cita ya comenzó o su estado no permite cambios.

> 📷 **[Apoyo visual pendiente — Figura 5.2.4-B]** Ventana *Detalle de la cita* del personal con el botón *Editar cita*.

---

**C. La ventana *Editar cita***

La ventana se abre con los datos actuales de la cita. En la parte superior muestra el identificador y el estado.

| Elemento | ¿Se puede modificar? | Descripción |
|---|---|---|
| **Cliente** | No | Solo lo ve el personal. Muestra nombre, correo y, si corresponde, la etiqueta *Visitante*. |
| **Fecha** | Sí | Nueva fecha de la cita. Debajo se indica la fecha límite (*Hasta el …*). |
| **Barbero** | Sí | Barberos de la misma sucursal que aceptan citas. El barbero actual siempre aparece en la lista. |
| **Sucursal** | No | Se muestra con un ícono de candado. |
| **Horarios disponibles** | Sí | Horario actual o nuevo horario, con la duración total en minutos. La lista de horas aparece plegada. |
| **Servicios** | Sí | Servicios de la cita, con su duración y precio, y el total. |
| **Notas** | Sí | Comentarios de la cita, de hasta 500 caracteres. |

Modifique **solo los datos que necesite**; los demás se conservan. Los procedimientos siguientes pueden combinarse y guardarse en una sola operación.

> 📷 **[Apoyo visual pendiente — Figura 5.2.4-C]** Ventana *Editar cita* con los datos actuales y la lista de horarios plegada.

**D. Reprogramar la cita (cambiar fecha, hora o barbero)**

> **Servicios sin cita:** la fecha y la hora no pueden modificarse, por lo que los pasos 1, 3 y 4 no aplican. Solo puede cambiar el barbero (paso 2), siempre que la otra persona esté disponible en el mismo horario.

1. Si desea otro día, presione el recuadro **Fecha** y elija el día en el calendario. Solo puede elegir **desde hoy hasta 30 días después del día en que se agendó la cita**. Recuerde que la barbería no abre los domingos.
2. Si desea que atienda otra persona, abra la lista **Barbero** y selecciónela.
3. En **Horarios disponibles**, presione la **flecha** del lado derecho para desplegar las horas libres.
4. Presione la hora que prefiera; quedará resaltada. El resumen mostrará **Nuevo horario** con la hora de inicio y de término.
   - La hora que ya tiene la cita se identifica con la leyenda **· actual**.
   - Al cambiar de fecha, el resumen indica **Elige un horario**: debe seleccionar una hora del nuevo día.
   - Al cambiar de barbero, la hora seleccionada se conserva si esa persona la tiene libre; de lo contrario, deberá elegir otra.
5. Verifique que aparezca el aviso **«Al guardar, la cita pasará a Reagendada.»**
6. Continúe con otros cambios o presione **Guardar cambios** (ver apartado G).

> 📷 **[Apoyo visual pendiente — Figura 5.2.4-D]** Lista de horarios desplegada con la hora actual, un nuevo horario seleccionado y el aviso de reagendado.

**E. Cambiar los servicios**

1. **Para agregar un servicio:** en la sección **Servicios**, presione **Añadir otro servicio** y elija uno de la lista. Cada opción muestra su duración y precio.
2. **Para quitar un servicio:** presione la **X** que aparece a la derecha del servicio. La cita debe conservar al menos uno, por lo que la X no se muestra cuando solo queda un servicio.
3. **Para reemplazar un servicio** cuando la cita tiene solo uno: agregue primero el nuevo y después quite el anterior.
4. Revise el **Total** (en citas con recompensa, **Total a pagar**) y la duración. Si el importe cambió, debajo se muestra el anterior (*Antes …*).
5. Verifique el horario en **Horarios disponibles**. Al cambiar los servicios, el sistema vuelve a consultar las horas libres según la nueva duración. Si la nueva selección dura **más** que la anterior, despliegue la lista y compruebe la disponibilidad.

> **Importante:** al agregar servicios, la ventana puede seguir mostrando el **Horario actual** aunque la nueva duración ya no quepa en él. El sistema lo comprueba al guardar y, si no hay tiempo suficiente, rechaza el cambio. En ese caso, elija otro horario u otro barbero.

Los servicios que ya estaban en la cita conservan el **precio y la duración con que se agendaron**; los servicios nuevos usan los del catálogo vigente. Si solo cambia los servicios, sin mover el horario ni el barbero, la cita **conserva su estado**.

> 📷 **[Apoyo visual pendiente — Figura 5.2.4-E]** Sección *Servicios* con la lista de *Añadir otro servicio* desplegada y el total actualizado.

**F. Agregar o modificar las notas**

1. En la sección **Notas**, escriba o corrija el texto (máximo **500 caracteres**; el contador muestra cuántos lleva).
2. Para eliminar las notas, borre todo el texto.

Si solo modifica las notas, la cita conserva su horario y su estado.

**G. Guardar o descartar los cambios**

1. Revise la fecha, el barbero, el horario, los servicios y el total.
2. Presione **Guardar cambios**. Mientras se procesa, el botón muestra **Guardando...**; espere sin cerrar la página.
3. Si los cambios se guardan, la ventana se cierra **sin mostrar un mensaje de confirmación** y la información se actualiza:
   - El **cliente** permanece en la página **Detalle de la cita**, ya actualizada.
   - El **personal** regresa al listado **Citas**. Si la nueva fecha queda fuera del periodo o de los filtros activos, la cita dejará de verse en el listado.
4. Compruebe los datos nuevos. Si cambió la fecha, la hora o el barbero, el estado será **Reagendada** y el seguimiento del detalle mostrará **Cita reagendada** con la fecha original.

Para **salir sin guardar**, presione **Cancelar** o la **X** de la ventana. También se cierra al hacer clic fuera de ella o al presionar la tecla **Esc**. Los cambios se descartan **sin pedir confirmación**.

> El botón **Cancelar** de esta ventana **no cancela la cita**; solo cierra la edición. Para cancelar la cita, consulte [5.2.5](#525-cancelar-una-cita).

> 📷 **[Apoyo visual pendiente — Figura 5.2.4-F]** Detalle de una cita *Reagendada* con el evento *Cita reagendada* en el seguimiento.

**Errores frecuentes y cómo resolverlos**

*Mensajes y situaciones dentro de la ventana de edición:*

| Situación o mensaje | Causa | Qué hacer |
|---|---|---|
| No aparece el botón **Editar cita**. | La cita ya comenzó o su estado es *Iniciada*, *Completada*, *Cancelada* o *Ausencia*. | Esa cita ya no puede editarse. Si necesita otro horario, agende una cita nueva. |
| *No puedes modificar la cita con menos de 8 horas de anticipación.* | El cliente intenta editar fuera del plazo permitido. | Comuníquese con la barbería: el personal puede hacer el cambio mientras la cita no haya comenzado. |
| *Esta cita ya comenzó, no se puede editar.* / *Solo se pueden editar citas agendadas o reagendadas.* | La cita dejó de cumplir las condiciones de edición. | Cierre la ventana para revisar su estado actual. El listado del personal se actualiza solo (ver [5.2.3](#523-consultar-y-filtrar-citas)); el cliente debe actualizar la página. |
| *Elige un horario disponible.* | Se presionó *Guardar cambios* sin una hora válida; suele ocurrir al cambiar de fecha, barbero o servicios. La lista de horarios se despliega automáticamente. | Elija una hora. Si la lista está vacía, cambie la fecha, el barbero o los servicios. |
| *No hay cambios que guardar.* | Los datos son iguales a los de la cita. | Modifique algún dato o cierre la ventana. |
| *Elige al menos un servicio.* | La cita no tiene servicios seleccionados. | Agregue al menos uno. |
| *No hay horarios disponibles ese día.* | El barbero no tiene un hueco suficiente para la duración total, ya terminó su turno o el día es domingo. | Pruebe con otra fecha u otro barbero, o revise los servicios. |
| *No se pudieron cargar los horarios. Intenta con otra fecha.* | Falla de conexión o del servidor; fecha escrita fuera del periodo permitido; o uno de los servicios que se están agregando fue dado de baja del catálogo. | Revise la conexión y la fecha. Si acaba de agregar un servicio, cierre y vuelva a abrir la ventana, y elija servicios vigentes. |
| *No se pudieron cargar los datos de la cita.* (u otro mensaje al abrir la ventana) | No se pudieron obtener los barberos o los servicios. | Cierre la ventana, verifique su conexión y vuelva a presionar **Editar cita**. |
| Una fecha no puede elegirse en el calendario. | Es anterior a hoy o posterior a la fecha límite indicada en *Hasta el …*. | Elija una fecha dentro del periodo. Si necesita una fecha posterior, cancele la cita y agende otra (recuerde el límite de 30 días a partir de hoy). |

*Mensajes que pueden aparecer al guardar.* Se muestran dentro de la ventana **Editar cita**:

| Mensaje | Significado | Qué hacer |
|---|---|---|
| *El horario seleccionado ya no está disponible. Elige otro.* / *El horario seleccionado no está disponible. Elige otro.* | El horario ya no está libre: otra cita lo ocupó o la nueva duración no cabe en él. | Cierre y vuelva a abrir **Editar cita** para actualizar los horarios; después elija otra hora, fecha o barbero. |
| *Los servicios seleccionados no caben en el turno del barbero.* | Con los nuevos servicios, la cita terminaría después del turno del barbero. | Elija una hora más temprana, otro barbero u otros servicios. |
| *El barbero no está aceptando citas.* / *El barbero no existe o no está aceptando citas.* (en ocasiones seguido de *en esta sucursal*) | La persona seleccionada dejó de estar disponible. Si es quien ya atendía la cita, que no acepte nuevas citas no impide conservarlo. | Cierre y vuelva a abrir la ventana, seleccione otro barbero y un horario disponible, y guarde de nuevo. |
| *El servicio no existe o está inactivo.* | Uno de los servicios que se están agregando fue dado de baja del catálogo. Los que ya estaban en la cita se conservan aunque se hayan dado de baja. | Cierre y vuelva a abrir la ventana, y elija servicios vigentes. |
| *Solo se pueden editar citas futuras.* | La cita comenzó mientras se editaba. | Ya no puede modificarse. |
| *Solo se pueden editar citas agendadas o reprogramadas.* | El estado cambió mientras se editaba (por ejemplo, se canceló o se registró la llegada). | Cierre la ventana y actualice la página. |
| *No se pudo guardar la cita.* | Mensaje general. Puede deberse a que la nueva fecha excede el periodo de reprogramación, a que el plazo de 8 horas del cliente venció mientras la ventana estaba abierta o a un error inesperado. | Verifique que la fecha no sea posterior a la indicada en *Hasta el …*. El cliente que ya esté dentro de las 8 horas previas debe comunicarse con la barbería. En otro caso, intente de nuevo. |
| *No se pudo conectar con el servidor. Revisa tu conexión e intenta de nuevo.* | No hubo conexión con el servidor. | Revise su conexión. Antes de repetir el cambio, actualice la página y compruebe si se guardó. |
| El sistema le pide iniciar sesión nuevamente. | La sesión expiró. | Inicie sesión (ver [3.4](#34-expiración-de-la-sesión)), compruebe los datos de la cita y repita los cambios. |

Si el problema persiste, consulte la sección [7. Soporte técnico](#7-soporte-técnico).

**Recomendaciones de uso**

- **Edite la cita en lugar de cancelarla** cuando solo necesite cambiar la fecha, la hora, el barbero, los servicios o las notas.
- **Cambie primero los servicios y después el horario:** la disponibilidad depende de la duración total.
- **Revise el resumen del horario antes de guardar**, para confirmar la hora de inicio y de término.
- **Cliente:** haga sus cambios con anticipación; con menos de 8 horas ya no podrá hacerlos por su cuenta.
- **Cliente:** si no encuentra un horario conveniente, cierre la ventana sin guardar: su cita original se mantiene.
- **Personal:** confirme el cambio con el cliente antes de guardarlo y **avísele después**, ya que el sistema no envía notificaciones por ediciones.
- **Recordatorios:** al reprogramar, los recordatorios de los clientes registrados se calculan con el nuevo horario (ver [4.4](#44-recordatorios-automáticos)).
- **Recompensa de fidelidad:** si la cita incluye un servicio gratis, la edición no quita la recompensa (tampoco la agrega a una cita que no la tiene). Al cambiar los servicios, el gratuito pasa a ser el más barato de la nueva selección; la ventana lo muestra junto con el **Total a pagar** antes de guardar (ver [4.7](#47-programa-de-fidelidad)).
- Utilice las **notas** para indicaciones sobre el servicio y evite incluir en ellas información personal delicada.

#### 5.2.5 Cancelar una cita

**Perfil:** Cliente · Recepcionista · Gerente/Asistente. Para conocer las reglas que rigen la cancelación, consulte el apartado [4.3.2](#432-consulta-edición-reprogramación-y-cancelación). La forma de **abrir** la cancelación cambia según el perfil; la ventana **Cancelar cita** es prácticamente igual para todos.

> **Importante:** la cancelación **no se puede deshacer**. Si solo necesita cambiar la fecha, la hora, el barbero, los servicios o las notas, **edite la cita** (ver [5.2.4](#524-editar-o-reprogramar-una-cita)).

**Antes de comenzar**, verifique que la cita cumpla con lo siguiente:

- Su estado es **Agendada** o **Reagendada**.
- Su hora de inicio **aún no ha llegado**.
- **Solo clientes:** faltan **8 horas o más** para la hora de inicio.

---

**A. Cómo abrir la cancelación (cliente)**

1. En el menú de navegación, presione **Mis Citas**. En teléfonos y tabletas, abra primero el menú ☰.
2. En la pestaña **Próximas citas**, presione la fila de la cita que desea cancelar.
3. En la página **Detalle de la cita**, presione **Cancelar cita**, al final de la página. Se abre la ventana **Cancelar cita**.

> El botón **Cancelar cita** solo aparece en citas Agendadas o Reagendadas que aún no empiezan. Si faltan menos de 8 horas, el botón sigue visible, pero la ventana muestra el mensaje *«No puedes cancelar la cita con menos de 8 horas de anticipación.»* y solo permite cerrarla.

> 📷 **[Apoyo visual pendiente — Figura 5.2.5-A]** Página *Detalle de la cita* del cliente con el botón *Cancelar cita*.

**B. Cómo abrir la cancelación (personal)**

1. En el menú de navegación, presione **Citas**.
2. Ubique la cita con la búsqueda o los filtros (ver [5.2.3](#523-consultar-y-filtrar-citas)). Recuerde que, sin fechas indicadas, el listado muestra de hoy a los próximos 30 días.
3. Presione la fila de la cita. Se abre la ventana **Detalle de la cita**.
4. Presione **Cancelar cita**. La ventana de detalle se cierra y se abre la ventana **Cancelar cita**.

> El **recepcionista** puede cancelar citas de su sucursal; el **gerente o asistente**, las de las sucursales a su cargo. El personal no tiene el límite de 8 horas. Si el botón **Cancelar cita** no aparece, la cita ya comenzó o su estado no permite cancelarla.

> 📷 **[Apoyo visual pendiente — Figura 5.2.5-B]** Ventana *Detalle de la cita* del personal con el botón *Cancelar cita*.

---

**C. Confirmar la cancelación**

1. Revise el resumen de la ventana para comprobar que sea **la cita correcta**: identificador, fecha, horario, barbero, servicios y total (en citas con recompensa, **Total a pagar**, junto al total original tachado). El personal ve además el nombre del **cliente**.
2. Si lo desea, escriba la razón en **Motivo de la cancelación**. Es **opcional** y admite hasta **255 caracteres**; el contador muestra cuántos lleva.
3. Si la cita incluye una recompensa del programa de fidelidad, la ventana lo informa:
   - Cliente: *«Conservas tu servicio gratis: se aplicará a la próxima cita que agendes.»*
   - Personal: *«El cliente conserva su servicio gratis: se aplicará a la próxima cita que agende.»*
4. Presione **Cancelar cita**. **Este botón ejecuta la cancelación de inmediato**, sin otra confirmación. Mientras se procesa, muestra **Cancelando...**; espere sin cerrar la página.

> 📷 **[Apoyo visual pendiente — Figura 5.2.5-C]** Ventana *Cancelar cita* con el resumen, el campo de motivo y los botones *Volver* y *Cancelar cita*.
>
> 📷 **[Apoyo visual pendiente — Figura 5.2.5-D]** Ventana *Cancelar cita* con el aviso de conservación de la recompensa.

**Cómo salir sin cancelar la cita**

Antes de confirmar, presione **Volver** o la **X** de la ventana. También se cierra al hacer clic fuera de ella o al presionar la tecla **Esc**. La cita se mantiene sin cambios y el motivo escrito se descarta.

**D. Verificar la cancelación**

Si la operación es correcta, la ventana se cierra **sin mostrar un mensaje de confirmación**. Compruebe el resultado:

- **Cliente:** permanece en la página **Detalle de la cita**. El estado cambia a **Cancelada** y desaparecen los botones *Editar cita* y *Cancelar cita*. En **Mis Citas**, la cita se encuentra ahora en la pestaña **Citas canceladas**.
- **Personal:** regresa al listado **Citas**, donde la cita aparece como **Cancelada**. Si tenía un filtro de **Estado** distinto de *Cancelada*, dejará de verse.

El seguimiento de la cita muestra el evento **Cita cancelada** con su fecha y hora y, si se capturó, el **motivo de la cancelación**. Tanto el cliente como el personal pueden verlo. El horario del barbero **queda disponible** para nuevas citas.

> 📷 **[Apoyo visual pendiente — Figura 5.2.5-E]** Detalle de una cita *Cancelada* con el evento *Cita cancelada* y su motivo en el seguimiento.
>
> 📷 **[Apoyo visual pendiente — Figura 5.2.5-F]** Pestaña *Citas canceladas* del cliente.

**Errores frecuentes y cómo resolverlos**

*Mensajes y situaciones antes de confirmar:*

| Situación o mensaje | Causa | Qué hacer |
|---|---|---|
| No aparece el botón **Cancelar cita**. | La cita ya comenzó o su estado es *Iniciada*, *Completada*, *Cancelada* o *Ausencia*. | Esa cita ya no puede cancelarse. |
| *No puedes cancelar la cita con menos de 8 horas de anticipación.* | El cliente intenta cancelar fuera del plazo permitido. | Comuníquese con la barbería: el personal puede cancelarla mientras no haya comenzado. |
| *Esta cita ya comenzó, no se puede cancelar.* | La hora de inicio ya llegó. | Cierre la ventana. Si el cliente no se presentó, la cita pasará a *Ausencia* (ver [4.3.3](#433-estado-y-progreso-de-la-cita)). |
| *Solo se pueden cancelar citas agendadas o reagendadas.* | El estado de la cita no permite cancelarla. | Cierre la ventana para revisar el estado actual. El listado del personal se actualiza solo; el cliente debe actualizar la página. |
| No se encuentra la cita que se desea cancelar. | Está en otro periodo o hay filtros activos. | Presione **Restablecer filtros** y ajuste el periodo en **Fecha de servicio** (personal), o revise la pestaña **Próximas citas** (cliente). |

*Mensajes que pueden aparecer al confirmar.* Se muestran dentro de la ventana **Cancelar cita**:

| Mensaje | Significado | Qué hacer |
|---|---|---|
| *Solo se pueden cancelar citas futuras.* | La cita comenzó antes de que se confirmara la cancelación. | Ya no puede cancelarse. |
| *Solo se pueden cancelar citas agendadas o reprogramadas.* | El estado cambió antes de confirmar (por ejemplo, ya se canceló o se registró la llegada). | Cierre la ventana y actualice la página. |
| *No tienes permiso para cancelar esta cita.* | La cita no corresponde a su cuenta o a sus sucursales. | Verifique que haya iniciado sesión con la cuenta correcta. Si el problema continúa, contacte al gerente o a soporte. |
| *La cita no existe.* | La cita ya no existe en el sistema. | Cierre la ventana y actualice el listado. |
| *No se pudo cancelar la cita.* | Mensaje general. Puede deberse a que el plazo de 8 horas del cliente venció mientras la ventana estaba abierta o a un error inesperado. | El cliente que ya esté dentro de las 8 horas previas debe comunicarse con la barbería. En otro caso, actualice la página, revise el estado de la cita e intente de nuevo. |
| *No se pudo conectar con el servidor. Revisa tu conexión e intenta de nuevo.* | No hubo conexión con el servidor. | Revise su conexión. Antes de repetir, actualice la página y compruebe si la cita ya aparece como *Cancelada*. |
| El sistema le pide iniciar sesión nuevamente. | La sesión expiró. | Inicie sesión (ver [3.4](#34-expiración-de-la-sesión)) y compruebe el estado de la cita antes de repetir la cancelación. |

Si el problema persiste, consulte la sección [7. Soporte técnico](#7-soporte-técnico).

**Recomendaciones de uso**

- **Revise el resumen antes de confirmar**, sobre todo si hay varias citas del mismo cliente o en fechas cercanas.
- **Reprograme en lugar de cancelar** si la cita solo necesita otro horario. Una cita cancelada no puede recuperarse: habría que agendar otra, y el horario original podría ya no estar disponible.
- **Cancele en cuanto sepa que no se asistirá**, para liberar el horario para otras personas.
- **Cliente:** recuerde el plazo de **8 horas**. Después de ese plazo, comuníquese con la barbería.
- **Personal:** confirme la cancelación con el cliente y, si usted la realiza, **avísele**, ya que el sistema no envía notificaciones por cancelaciones.
- **Personal:** las citas de **visitantes** solo puede cancelarlas el personal, porque no tienen una cuenta asociada.
- **Recordatorios:** una cita cancelada deja de generar recordatorios (ver [4.4](#44-recordatorios-automáticos)). Un mensaje enviado antes de la cancelación permanece en Telegram.
- **Recompensa de fidelidad:** cancelar no hace perder la recompensa; no presentarse sí. Si no se va a asistir, es preferible cancelar a tiempo (ver [4.7](#47-programa-de-fidelidad)).
- Como el sistema **no procesa pagos**, cancelar no genera cargos ni reembolsos.
- Si escribe un motivo, sea breve y evite incluir información personal delicada. El motivo se muestra en el seguimiento de la cita, por lo que **el cliente también puede ver el que escriba el personal**.

#### 5.2.6 Registrar la llegada del cliente (check-in)

**Perfil:** Recepcionista · Gerente/Asistente. El cliente no registra su propia llegada. Para conocer las reglas que rigen el check-in, consulte el apartado [4.3.3](#433-estado-y-progreso-de-la-cita). El check-in cambia el estado de la cita a **Iniciada** y puede registrarse desde el **listado** de citas o desde el **detalle** de una cita.

> **Importante:** el check-in se registra **de inmediato**, sin ventana de confirmación, y **no se puede deshacer**. Después de registrarlo, la cita ya no puede editarse ni cancelarse, y pasa automáticamente a **Completada** al llegar su hora de término. Regístrelo solo cuando el cliente **ya se encuentre en la barbería**.

**Antes de comenzar**, verifique que la cita cumpla con lo siguiente:

- Su estado es **Agendada** o **Reagendada**.
- **No** es un servicio sin cita (etiqueta **Walk-in**), ya que estos registran su llegada automáticamente.
- La hora actual está dentro de la **ventana de check-in**: desde **15 minutos antes** de la hora de inicio y **hasta antes de que se cumplan 10 minutos** después de ella.
- Si es un **check-in anticipado** (antes de la hora de inicio), el mismo barbero no tiene otra cita Agendada, Reagendada o Iniciada en los 15 minutos previos.

Por ejemplo, para una cita que inicia a las **12:00**:

| Hora actual | ¿Se puede registrar el check-in? |
|---|---|
| Antes de las 11:45 | No. Es demasiado pronto. |
| De las 11:45 a antes de las 12:00 | Sí, **si el barbero no tiene otra cita pendiente** en ese periodo. |
| De las 12:00 a antes de las 12:10 | Sí, aunque el barbero tenga otra cita en el periodo previo. |
| A partir de las 12:10 | No. La ventana venció y la cita pasa a **Ausencia**. |

---

**A. Ubicar la cita**

1. En el menú de navegación, presione **Citas**. En teléfonos y tabletas, abra primero el menú ☰.
2. Ubique la cita del cliente. Sin fechas indicadas, el listado muestra de hoy a los próximos 30 días, ordenado de la fecha más próxima a la más lejana.
3. Si hay muchas citas, escriba el **nombre o correo del cliente** en el buscador o use los filtros (ver [5.2.3](#523-consultar-y-filtrar-citas)). Los **visitantes** no tienen correo; búsquelos por nombre.
4. Compruebe con el cliente la **hora**, el **barbero** y los **servicios**.

Una vez ubicada la cita, registre la llegada con el método **B** o el **C**.

---

**B. Registrar el check-in desde el listado**

Es la forma más rápida.

1. En la columna **Acciones** de la cita, presione **Check-in**. En pantallas pequeñas, es posible que deba desplazar la tabla hacia un lado para ver la columna.
2. Mientras se procesa, el botón muestra **Registrando...** y los demás botones de check-in quedan deshabilitados. Espere sin cerrar la página.

La columna **Acciones** puede mostrar lo siguiente:

| Contenido | Significado |
|---|---|
| Botón **Check-in** | La cita está dentro de la ventana de check-in. |
| **Automático** | Es un servicio sin cita pendiente de iniciar; no requiere ninguna acción. |
| **—** | El check-in no está disponible en este momento o para el estado de la cita. |

> 📷 **[Apoyo visual pendiente — Figura 5.2.6-A]** Listado *Citas* del personal con el botón *Check-in* en la columna *Acciones*, junto con filas que muestren *Automático* y *—*.
>
> 📷 **[Apoyo visual pendiente — Figura 5.2.6-B]** Botón de la columna *Acciones* con el indicador *Registrando...*.

---

**C. Registrar el check-in desde el detalle de la cita**

Use este método si desea revisar todos los datos antes de registrar la llegada.

1. En el listado, presione la fila de la cita (fuera del botón **Check-in**). Se abre la ventana **Detalle de la cita**.
2. Revise el cliente, la fecha, el horario, el barbero, los servicios y las notas.
3. Presione **Check-in**, en la parte inferior de la ventana.
4. Mientras se procesa, el botón muestra **Registrando check-in...** y la ventana no puede cerrarse.

> El botón **Check-in** del detalle solo aparece cuando la cita está dentro de la ventana de check-in.

> 📷 **[Apoyo visual pendiente — Figura 5.2.6-C]** Ventana *Detalle de la cita* del personal con el botón *Check-in*.

---

**D. Verificar el registro**

Si la operación es correcta:

1. Aparece durante unos segundos el aviso **Check-in registrado para {nombre del cliente}.** en la parte superior derecha. Si usó el detalle, la ventana se cierra.
2. El listado se actualiza y la cita aparece como **Iniciada**. Si tenía un filtro de **Estado** distinto de *Iniciada*, dejará de verse.
3. Al abrir el detalle, el seguimiento muestra el evento **Check-in registrado** con la fecha y hora en que se realizó, y ya no aparecen los botones **Editar cita** ni **Cancelar cita**.

El check-in **no cambia el horario** de la cita: la hora de inicio y la de término se conservan, aunque el cliente haya llegado antes o después. La cita pasa a **Completada** automáticamente al llegar su hora de término.

> 📷 **[Apoyo visual pendiente — Figura 5.2.6-D]** Aviso *Check-in registrado* y cita con estado *Iniciada* en el listado.
>
> 📷 **[Apoyo visual pendiente — Figura 5.2.6-E]** Detalle de una cita *Iniciada* con el evento *Check-in registrado* en el seguimiento.

**Servicios sin cita (Walk-in)**

Los servicios sin cita **no requieren check-in manual**: el sistema lo registra automáticamente al llegar su hora de inicio. Mientras estén pendientes, el detalle muestra un aviso que lo indica. Consulte el apartado [5.2.7](#527-registrar-un-servicio-sin-cita).

> 📷 **[Apoyo visual pendiente — Figura 5.2.6-F]** Detalle de un servicio sin cita pendiente con el aviso de check-in automático.

**Errores frecuentes y cómo resolverlos**

*Situaciones en las que no se puede iniciar el registro:*

| Situación | Causa | Qué hacer |
|---|---|---|
| No aparece el botón **Check-in** y faltan más de 15 minutos para la cita. | La ventana de check-in aún no se abre. | Espere hasta 15 minutos antes de la hora de inicio. |
| Ya es hora, pero el botón **Check-in** no aparece. | La pantalla revisa la hora aproximadamente cada 30 segundos. También puede deberse a que la hora del dispositivo es incorrecta. | Espere unos segundos. Si no aparece, compruebe la fecha y la hora del dispositivo y actualice la página. |
| No aparece el botón y ya pasaron 10 minutos o más desde la hora de inicio. | La ventana de check-in venció. | No es posible registrar la llegada en esa cita (vea la nota *Si el cliente llega después de la ventana*, más adelante). |
| No aparece el botón en una cita con etiqueta **Walk-in**. | El check-in de los servicios sin cita es automático. | No se requiere ninguna acción. |
| No aparece el botón y la cita está *Iniciada*, *Completada*, *Cancelada* o *Ausencia*. | El estado de la cita no admite check-in. | Abra el detalle y revise el seguimiento para saber qué ocurrió. |
| No se encuentra la cita del cliente. | Hay filtros activos, la cita es de otra fecha o sucursal, o no fue agendada. | Presione **Restablecer filtros** y busque de nuevo. Confirme la fecha y la sucursal con el cliente. Si no tiene cita, puede registrar un servicio sin cita (ver [5.2.7](#527-registrar-un-servicio-sin-cita)). |

*Mensajes que pueden aparecer al registrar el check-in.* Si usó el listado, el mensaje aparece **arriba de la tabla** y puede cerrarse con la **X**; si usó el detalle, aparece **dentro de la ventana**. Después del error, el sistema **vuelve a consultar el listado**, por lo que, si hay conexión, la fila y el detalle muestran el estado actual sin actualizar la página. Si la cita deja de cumplir los filtros activos, desaparece del listado.

| Mensaje | Causa | Qué hacer |
|---|---|---|
| *No se puede hacer check-in anticipado: el barbero tiene otra cita en el horario previo.* | El mismo barbero tiene una cita pendiente o en curso en los 15 minutos previos. Esto incluye la cita de un cliente que aún no llega. | Pida al cliente que espere y registre el check-in **a partir de la hora de inicio** de su cita, antes de que se cumplan 10 minutos. |
| *Es demasiado pronto para hacer check-in. Se habilita 15 minutos antes de la hora de inicio.* | Faltan más de 15 minutos, por ejemplo, porque la cita se reagendó o la hora del dispositivo está adelantada. | Revise el horario actualizado de la cita y la hora del dispositivo, y espere a que se abra la ventana. |
| *La ventana de check-in venció (10 minutos después de la hora de inicio).* | Pasaron 10 minutos o más desde la hora de inicio. | No es posible registrar la llegada en esa cita. |
| *Esta cita ya no admite check-in porque su estado cambió.* | Otra persona registró la llegada o canceló la cita, o el sistema la marcó como *Ausencia*. | Revise el estado actual en el listado o en el detalle. |
| *No se pudo registrar el check-in porque el estado o el horario de la cita ya no lo permite.* | La cita cambió antes de completar el registro. | Revise los datos actuales de la cita en el listado o en el detalle. |
| *No tienes permiso para registrar el check-in de esta cita.* | La cita no pertenece a su sucursal o a las sucursales a su cargo. | Verifique que haya iniciado sesión con la cuenta correcta. Si el problema continúa, contacte al gerente o a soporte. |
| *No se encontró la cita solicitada.* | La cita ya no existe en el sistema. | Si el detalle está abierto, ciérrelo y vuelva a buscar la cita en el listado. |
| *No se pudo conectar con el servidor. Verifica tu conexión e intenta de nuevo.* | No hubo conexión con el servidor. | Revise su conexión. Antes de repetir, actualice la página y compruebe si la cita ya aparece como *Iniciada*. |
| El sistema le pide iniciar sesión nuevamente. | La sesión expiró. | Inicie sesión (ver [3.4](#34-expiración-de-la-sesión)) y compruebe el estado de la cita antes de repetir el registro. |

> **Si el cliente llega después de la ventana:** la cita pasa a **Ausencia** y no puede reactivarse. Si desea atenderlo, puede registrar un **servicio sin cita**, siempre que quede disponibilidad ese día (ver [5.2.7](#527-registrar-un-servicio-sin-cita)). Si la cita incluía una recompensa del programa de fidelidad, la *Ausencia* hace que el cliente la pierda (ver [4.7](#47-programa-de-fidelidad)).

Si el problema persiste, consulte la sección [7. Soporte técnico](#7-soporte-técnico).

**Recomendaciones de uso**

- **Registre la llegada en cuanto el cliente se presente.** Si pasan 10 minutos desde la hora de inicio sin check-in, la cita se marca como *Ausencia*, aunque el cliente esté en la barbería.
- **Confirme que sea la cita correcta antes de presionar el botón**, sobre todo si hay clientes con nombres parecidos o un cliente con varias citas. No hay confirmación previa ni forma de revertir el registro.
- **No registre llegadas por adelantado** para clientes que aún no están presentes: la cita pasaría a *Completada* y contaría como servicio atendido en el programa de fidelidad.
- **Haga los cambios necesarios antes del check-in.** Los servicios, el barbero y las notas solo pueden modificarse antes de la hora de inicio y mientras la cita no esté *Iniciada* (ver [5.2.4](#524-editar-o-reprogramar-una-cita)).
- **Mantenga visible la pestaña** del listado para que se actualice cada minuto (ver [5.2.3](#523-consultar-y-filtrar-citas)). Si necesita la información más reciente de inmediato, actualice la página.
- Para registrar que un cliente **no se presentó**, consulte el apartado [5.2.8](#528-seguimiento-de-estados).

#### 5.2.7 Registrar un servicio sin cita

**Perfil:** Recepcionista · Gerente/Asistente. Los clientes no pueden registrar servicios sin cita. Para conocer las reglas que los rigen, consulte *Servicios sin cita* en el apartado [4.3.3](#433-estado-y-progreso-de-la-cita). Use este procedimiento cuando una persona **llega a la barbería sin haber agendado** y desea atenderse **ese mismo día**. En los listados, estos servicios se identifican con la etiqueta **Walk-in**.

> **Importante:** al llegar la hora de inicio, el sistema **registra el check-in automáticamente**. Después, el servicio ya no puede editarse ni cancelarse, y pasa a **Completada** al llegar su hora de término. Registre el servicio solo si el cliente **está en la barbería** y aceptó el horario.

**Antes de comenzar:**

- Pregunte al cliente qué **servicios** desea.
- Pregunte si **tiene una cuenta** en la plataforma. Si no la tiene, se registra como **visitante**.
- Considere que solo pueden usarse **horarios del día en curso**. Si no queda disponibilidad hoy, deberá ofrecerle agendar otro día (ver [5.2.2](#522-agendar-una-cita-personal)).
- El horario que ofrece el sistema **no necesariamente es inmediato**: depende del turno y de las citas de cada barbero, así como de la duración de los servicios.

---

**A. Abrir el registro de un servicio sin cita**

1. En el menú de navegación, presione **Agendar Cita**. En teléfonos y tabletas, abra primero el menú ☰.
2. En la parte superior de la página, presione **Registrar servicio sin cita**. El título de la página cambia a **Registrar servicio sin cita**.

> Para volver al agendado normal, presione **Agendar cita con fecha**. Al cambiar entre ambos modos, el formulario se vacía.

> 📷 **[Apoyo visual pendiente — Figura 5.2.7-A]** Página *Agendar cita* del personal con el botón *Registrar servicio sin cita*.

---

**B. Capturar la sucursal, los servicios y el cliente**

1. En **Sucursal**, seleccione el local. Si solo tiene una sucursal disponible, como en el caso del **recepcionista**, aparece ya seleccionada. El **gerente o asistente** puede elegir cualquiera de las sucursales a su cargo.
2. En **Servicio**, seleccione el servicio solicitado. Si requiere más de uno, use **Añadir otro servicio** (y la **X** para quitar uno).
3. En la sección **Cliente**, indique a nombre de quién se registra el servicio, igual que en el paso 4 del apartado [5.2.2](#522-agendar-una-cita-personal):
   - **Cliente registrado:** búsquelo por nombre, apellido o correo y presione el resultado correcto.
   - **Visitante:** escriba su nombre completo (máximo 100 caracteres).

> 📷 **[Apoyo visual pendiente — Figura 5.2.7-B]** Formulario en modo *Registrar servicio sin cita* con la sucursal, los servicios y el cliente capturados.

---

**C. Elegir el barbero y el horario**

En este modo **no hay calendario**. Cuando la sucursal y al menos un servicio están seleccionados, aparece el panel **Próximo horario de hoy**.

1. Revise las opciones. El sistema muestra **una por barbero**, con su **primer horario disponible de hoy** para los servicios elegidos, ordenadas de la hora más temprana a la más tardía. Los barberos sin disponibilidad no aparecen.
2. El sistema **preselecciona la primera opción** de la lista. Cuando hay horarios distintos, el más temprano se identifica como **Más próximo**.
3. Informe al cliente las opciones (barbero y hora) y presione **la que prefiera**. La opción elegida queda resaltada.

> 📷 **[Apoyo visual pendiente — Figura 5.2.7-C]** Panel *Próximo horario de hoy* con varios barberos, la etiqueta *Más próximo* y una opción seleccionada.
>
> 📷 **[Apoyo visual pendiente — Figura 5.2.7-D]** Panel con el mensaje *No queda disponibilidad hoy para estos servicios*.

---

**D. Revisar y registrar**

1. En el panel **Información de la cita**, identificado con la etiqueta **Walk-in**, revise el cliente, la sucursal, la fecha (la de hoy), el horario con el barbero, los servicios, el precio total y la duración total. Si al cliente registrado le corresponde la **recompensa del programa de fidelidad**, el panel muestra además el servicio gratuito y el **Total a pagar** (ver [4.7](#47-programa-de-fidelidad)).
2. Compruebe que **la hora elegida no haya pasado** mientras capturaba los datos, ya que la lista de horarios no se actualiza sola.
3. Presione **Registrar servicio**. El botón se habilita cuando están completos el cliente, la sucursal, los servicios y el horario. Presiónelo una sola vez y espere sin cerrar la página.

Debajo del botón, el sistema indica a qué hora la cita *pasará sola a "en curso"*. Ese momento corresponde al cambio al estado **Iniciada**.

> 📷 **[Apoyo visual pendiente — Figura 5.2.7-E]** Panel *Información de la cita* con la etiqueta *Walk-in* y el botón *Registrar servicio*.

**Cómo hacer cambios antes de registrar**

- Si cambia la **sucursal** o los **servicios**, el sistema vuelve a consultar los horarios y preselecciona la primera opción. **Confirme de nuevo el barbero** que eligió el cliente.
- El botón **Cancelar** vacía el formulario, incluido el cliente. Si solo tiene una sucursal disponible, esta se selecciona de nuevo. No cancela ningún servicio ya registrado.

---

**E. Verificar el registro y dar seguimiento**

Si la operación es correcta, ocurre lo siguiente:

- **Servicio sin recompensa:** el sistema muestra **«Servicio sin cita registrado correctamente.»** y lo lleva al listado **Citas**.
- **Servicio con recompensa:** se abre la ventana **Servicio sin cita registrado**, con el servicio gratuito y el total a pagar. Presione **Ver citas** para ir al listado, o **Registrar otro** para volver al formulario vacío. Cerrar la ventana tiene el mismo efecto que **Registrar otro**.

Si el resumen anticipaba la recompensa pero ya no correspondía al registrar, la ventana avisa que el servicio **se registró sin servicio gratis** (ver [4.7](#47-programa-de-fidelidad)).

El servicio avanza así:

| Momento | Estado | Qué observará |
|---|---|---|
| Desde el registro y antes de la hora de inicio | **Agendada** | Etiqueta **Walk-in** y la leyenda **Automático** en la columna *Acciones*. El seguimiento muestra **Walk-in registrado**. |
| A partir de la hora de inicio (la actualización puede tardar cerca de un minuto) | **Iniciada** | El seguimiento agrega **Check-in registrado**, con la indicación *Check-in automático (Walk-in)* y la hora de inicio programada. |
| A partir de la hora de término | **Completada** | El seguimiento agrega **Cita completada**. |

El personal **no necesita registrar el check-in** y un servicio sin cita **nunca pasa a *Ausencia***. Los cambios de estado aparecen en el listado del personal con su actualización automática (ver [5.2.3](#523-consultar-y-filtrar-citas)).

> 📷 **[Apoyo visual pendiente — Figura 5.2.7-F]** Listado *Citas* con un servicio sin cita recién registrado: aviso de confirmación, etiqueta *Walk-in* y leyenda *Automático*.

**Si algo cambia antes de la hora de inicio**

Mientras no llegue la hora de inicio, el servicio puede cancelarse y editarse, pero su **fecha y hora no pueden modificarse**.

- **El cliente se retira o ya no desea el servicio:** cancélelo **antes de la hora de inicio** (ver [5.2.5](#525-cancelar-una-cita)). Si no lo hace, el sistema lo registrará como atendido.
- **Cambian los servicios o el barbero:** edite la cita (ver [5.2.4](#524-editar-o-reprogramar-una-cita)). El cambio solo es posible si hay disponibilidad **en el mismo horario**. Si no la hay, cancele el servicio y regístrelo de nuevo.
- **Desea agregar notas:** el formulario de registro no tiene campo de notas. Puede agregarlas editando la cita antes de la hora de inicio.
- **El cliente prefiere otra hora de hoy:** cancele el servicio sin cita y regístrelo de nuevo, eligiendo entre los horarios que ofrezca el sistema.
- **El cliente prefiere atenderse otro día:** cancele el servicio sin cita y agende una **cita normal** (ver [5.2.2](#522-agendar-una-cita-personal)).

**Errores frecuentes y cómo resolverlos**

*Situaciones durante la captura:*

| Situación o mensaje | Causa | Qué hacer |
|---|---|---|
| No aparece el botón **Registrar servicio sin cita**. | No se encuentra en la página *Agendar Cita* o su cuenta no es de personal. | Presione **Agendar Cita** en el menú y verifique la cuenta con la que inició sesión. |
| Las listas de **Sucursal** o **Servicio** aparecen vacías. | No se pudieron cargar los datos o no hay sucursales o servicios activos disponibles para su cuenta. | Actualice la página. Si continúan vacías, contacte al gerente o a soporte. |
| *Selecciona una sucursal y al menos un servicio para ver la disponibilidad.* | Falta elegir la sucursal o el servicio. | Complete ambos datos. |
| *No queda disponibilidad hoy para estos servicios. No es posible registrar el servicio sin cita. Ofrece al cliente agendar otro día.* | Ningún barbero tiene hoy un espacio suficiente: las agendas están llenas, los turnos terminan antes de que concluya el servicio o la sucursal no abre ese día (domingo). | Ofrezca agendar otro día (ver [5.2.2](#522-agendar-una-cita-personal)). Si el cliente acepta un servicio más corto o menos servicios, ajuste la selección y revise si hay horarios. |
| No aparece un barbero en las opciones. | No le queda un horario suficiente hoy, está fuera de turno o no está aceptando citas. | Ofrezca otra de las opciones. Si cree que es un error, pida al gerente que revise la configuración del barbero. |
| El panel muestra *No se pudo consultar el próximo horario disponible. Intenta de nuevo.*, *No se pudo conectar con el servidor. Revisa tu conexión e intenta de nuevo.* u otro mensaje de error. | Falló la consulta de horarios. | Revise la conexión y actualice la página. Deberá capturar de nuevo los datos. |
| El botón **Registrar servicio** aparece deshabilitado. | Falta el cliente, la sucursal, el servicio o el horario, o los horarios todavía se están consultando. | Complete los datos y presione una de las opciones de horario, aunque la lista ya esté visible. |
| *No se encontraron clientes.* | Ningún cliente coincide con la búsqueda. | Revise la ortografía o busque por correo. Si la persona no tiene cuenta, use **Visitante**. |

*Mensajes que pueden aparecer al registrar.* Aparecen durante unos segundos en la parte superior derecha:

| Mensaje | Significado | Qué hacer |
|---|---|---|
| *El horario seleccionado se ocupó mientras tanto. Se recalculó el próximo horario disponible.* | El horario ya no está disponible porque su hora pasó o alguien más lo ocupó. | El sistema preselecciona la primera opción de la nueva lista, que **puede ser de otro barbero**. Revísela con el cliente, elija una opción y presione **Registrar servicio** de nuevo. |
| *El barbero no existe o no está aceptando citas.* (en ocasiones seguido de *en esta sucursal*) | El barbero dejó de estar disponible. | Actualice la página y capture de nuevo el servicio con otro barbero. |
| *El servicio no existe o está inactivo.* | Un servicio dejó de estar disponible. | Actualice la página y seleccione otro servicio. |
| *La sucursal no existe o está inactiva.* | La sucursal no está disponible. | Contacte al gerente o a soporte. |
| *El cliente no existe.* | El cliente seleccionado ya no existe en el sistema. | Busque de nuevo al cliente. |
| *No tienes permiso para agendar esta cita.* o *No tienes permiso para registrar servicios sin cita en esta sucursal.* | La sucursal no corresponde a su cuenta. | Verifique la cuenta y la sucursal. Si el problema continúa, contacte al gerente o a soporte. |
| *No se pudo registrar el servicio sin cita. Intenta de nuevo.* | Mensaje general ante un error inesperado u otro rechazo del servidor. | **Antes de repetir**, consulte **Citas** para comprobar que el servicio no se haya registrado. Si no aparece, captúrelo de nuevo. |
| *No se pudo conectar con el servidor. Revisa tu conexión e intenta de nuevo.* | No hubo conexión con el servidor. | Revise su conexión. **Antes de repetir**, consulte **Citas** para comprobar que el servicio no se haya registrado y así evitar un duplicado. |
| El sistema le pide iniciar sesión nuevamente. | La sesión expiró. | Inicie sesión (ver [3.4](#34-expiración-de-la-sesión)), compruebe en **Citas** si el servicio se registró y, si no, repita el procedimiento. |

Si el problema persiste, consulte la sección [7. Soporte técnico](#7-soporte-técnico).

**Recomendaciones de uso**

- **Registre el servicio en cuanto el cliente confirme.** Los primeros horarios pueden estar muy próximos y dejar de estar disponibles si la captura se demora.
- **Comunique la hora de inicio y el barbero** antes de registrar, sobre todo si el cliente tendrá que esperar.
- **Confirme que el barbero seleccionado sea el que eligió el cliente** antes de presionar **Registrar servicio**, en especial después de cambiar los servicios o de recibir un aviso de horario ocupado.
- **Confirme todos los servicios desde el registro.** Solo podrán cambiarse antes de la hora de inicio, que puede ser en pocos minutos.
- **Prefiera «Cliente registrado»** si el cliente tiene cuenta: así el servicio queda en su historial y, al completarse, cuenta para el programa de fidelidad (ver [4.7](#47-programa-de-fidelidad)). Los servicios de **visitantes** no suman a ningún conteo.
- **Cancele a tiempo los servicios que no se realizarán**, para liberar el horario y evitar que se registren como atendidos.
- Los servicios sin cita **no generan recordatorios** (ver [4.4](#44-recordatorios-automáticos)).
- **No use este procedimiento para un cliente que ya tiene una cita de hoy.** Si llegó dentro de la ventana permitida, registre su check-in (ver [5.2.6](#526-registrar-la-llegada-del-cliente-check-in)).
- Recuerde al cliente que el **pago se realiza en la barbería**.

#### 5.2.8 Seguimiento de estados

**Perfil:** Cliente (solo consulta) · Recepcionista · Gerente/Asistente. La opción **Marcar inasistencia** es exclusiva del **recepcionista**. Para conocer el significado de cada estado, el ciclo de vida de la cita y las transiciones automáticas, consulte el apartado [4.3.3](#433-estado-y-progreso-de-la-cita).

El seguimiento permite saber **en qué punto se encuentra una cita** y **qué ha ocurrido con ella**. La plataforma lo muestra de dos formas:

- La **etiqueta de estado**, que indica la situación actual. Aparece en el listado y en el detalle de la cita.
- La sección **Seguimiento** del detalle, una línea de tiempo con los hechos de la cita y su fecha y hora.

No existe una opción para elegir o cambiar libremente el estado de una cita: este cambia como resultado de una acción (reprogramar, registrar la llegada, cancelar o marcar la inasistencia) o de forma **automática** según la hora.

> **Importante:** la pantalla **Citas** del **personal** se actualiza sola cada minuto mientras la pestaña está visible, incluida la ventana **Detalle de la cita** (ver [5.2.3](#523-consultar-y-filtrar-citas)). La vista del **cliente** **no se actualiza sola**: si mantiene abierto un listado o un detalle, **actualice la página** para ver los cambios automáticos y los que hayan hecho otras personas.

**Cómo identificar el estado**

| Etiqueta | Color | ¿Es un estado final? |
|---|---|---|
| **Agendada** | Turquesa | No |
| **Reagendada** | Dorado | No |
| **Iniciada** | Azul | No |
| **Completada** | Verde | Sí |
| **Cancelada** | Rosa | Sí |
| **Ausencia** | Terracota | Sí |

Además de su estado, una cita puede mostrar el distintivo **Walk-in** (servicio sin cita) o el de recompensa del programa de fidelidad (una **estrella** en el listado y la etiqueta **Incluye un servicio gratis** en el detalle). Estos distintivos no son estados.

---

**A. Cliente: consultar el estado y el seguimiento de una cita**

1. En el menú de navegación, presione **Mis Citas**. En teléfonos y tabletas, abra primero el menú ☰.
2. Elija la pestaña donde se encuentra la cita:

   | Estado de la cita | Pestaña |
   |---|---|
   | **Agendada**, **Reagendada** o **Iniciada** cuyo horario aún no termina | **Próximas citas** |
   | **Completada** o **Ausencia** | **Citas pasadas** |
   | **Cancelada** | **Citas canceladas** |

   Una cita cuyo horario ya terminó aparece en **Citas pasadas**, aunque su estado todavía no se haya actualizado.

3. Consulte la columna **Estado**. El cliente no cuenta con un filtro por estado; para buscar una cita, use las pestañas y los filtros descritos en el apartado [5.2.3](#523-consultar-y-filtrar-citas).
4. Presione la fila de la cita. Se abre la página **Detalle de la cita**, con la etiqueta de estado en la parte superior.
5. Revise la sección **Seguimiento** (ver *Cómo interpretar el seguimiento*, más adelante).
6. Para volver al listado, presione **Volver a mis citas**.

Los botones **Editar cita** y **Cancelar cita** solo aparecen en citas **Agendadas** o **Reagendadas** que aún no han comenzado. Que aparezcan no significa que el cambio todavía esté permitido: si faltan menos de 8 horas, el sistema le indica que ya no puede hacerlo (ver [5.2.4](#524-editar-o-reprogramar-una-cita) y [5.2.5](#525-cancelar-una-cita)).

El cliente **no puede cambiar el estado** de su cita registrando su llegada o una inasistencia. Solo puede reprogramarla o cancelarla dentro del plazo permitido.

> 📷 **[Apoyo visual pendiente — Figura 5.2.8-A]** Pantalla *Mis citas* del cliente con las etiquetas de estado en la columna *Estado*.
>
> 📷 **[Apoyo visual pendiente — Figura 5.2.8-B]** Página *Detalle de la cita* del cliente con la etiqueta de estado y la sección *Seguimiento*.

---

**B. Personal: dar seguimiento a las citas**

El **recepcionista** consulta las citas de su sucursal; el **gerente o asistente**, las de las sucursales a su cargo.

1. En el menú de navegación, presione **Citas**.
2. Revise la columna **Estado**. Sin fechas indicadas, el listado muestra de hoy a los próximos 30 días. Para revisar citas de días anteriores, defina el periodo en **Fecha de servicio (desde) / (hasta)**.
3. Para ver solo las citas de un estado, presione **Filtros** y elíjalo en **Estado**. Para volver a verlas todas, seleccione **Todos los estados**. La opción **Restablecer filtros** limpia además la búsqueda y los demás filtros (ver [5.2.3](#523-consultar-y-filtrar-citas)).
4. Presione la fila de la cita. Se abre la ventana **Detalle de la cita**.
5. Revise la etiqueta de estado, en la parte superior, y la sección **Seguimiento**.

La ventana se actualiza junto con el listado, cada minuto mientras la pestaña está visible, por lo que no es necesario cerrarla para ver los cambios. Si necesita consultarlos de inmediato, actualice la página y vuelva a abrir el detalle.

Las acciones disponibles en el detalle dependen del estado y de la hora de la cita:

| Situación de la cita | Acciones disponibles |
|---|---|
| **Agendada** o **Reagendada**, antes de su hora de inicio | **Editar cita** y **Cancelar cita**. Además, **Check-in** desde 15 minutos antes (excepto en servicios sin cita). |
| **Agendada** o **Reagendada**, desde su hora de inicio | **Check-in** hasta antes de que pasen 10 minutos y, solo para la recepción, **Marcar inasistencia**. No aplican a servicios sin cita. |
| **Iniciada**, **Completada**, **Cancelada** o **Ausencia** | Ninguna: la cita ya no admite cambios manuales. |

El recepcionista ve el botón de inasistencia en **todas** las citas, pero **deshabilitado** cuando no corresponde usarlo. El gerente o asistente no ve este botón.

Para realizar cada acción, consulte los apartados [5.2.4](#524-editar-o-reprogramar-una-cita) (editar o reprogramar), [5.2.5](#525-cancelar-una-cita) (cancelar) y [5.2.6](#526-registrar-la-llegada-del-cliente-check-in) (check-in).

> 📷 **[Apoyo visual pendiente — Figura 5.2.8-C]** Listado *Citas* del personal con el filtro *Estado* desplegado y citas con distintas etiquetas.
>
> 📷 **[Apoyo visual pendiente — Figura 5.2.8-D]** Ventana *Detalle de la cita* del personal con la etiqueta de estado y la sección *Seguimiento*.

---

**Cómo interpretar el seguimiento**

*Aplica a todos los perfiles.* La línea de tiempo se lee **de arriba hacia abajo**, en orden cronológico. El último punto aparece resaltado.

| Evento | Fecha y hora que muestra | Información adicional |
|---|---|---|
| **Cita agendada** o **Walk-in registrado** | Cuándo se creó la cita. | — |
| **Cita reagendada** | Cuándo se cambió por última vez la fecha, la hora o el barbero. | **Fecha original:** la fecha y hora con las que se agendó por primera vez. |
| **Check-in registrado** | Cuándo se registró la llegada. En un servicio sin cita, su hora de inicio programada. | *Check-in automático (Walk-in)*, en servicios sin cita. |
| **Cliente ausente** | La **hora de inicio programada** de la cita, no la hora en que se marcó la ausencia. | *El cliente no se presentó*. |
| **Cita cancelada** | Cuándo se canceló. | El motivo, si se indicó. |
| **Cita completada** | La hora de término de la cita. | — |

Tenga en cuenta lo siguiente:

- La fecha que aparece **debajo de cada evento** no es siempre la fecha de la cita. La fecha y el horario vigentes de la cita se muestran en los datos generales del detalle.
- El evento **Cita reagendada** aparece en toda cita a la que se le cambió la fecha, la hora o el barbero, y **se conserva aunque el estado cambie** a *Iniciada*, *Completada*, *Cancelada* o *Ausencia*. Por ello, el seguimiento puede mostrarlo aunque la etiqueta de estado ya no sea *Reagendada*.
- Cambiar solo los **servicios** o las **notas** no convierte una cita *Agendada* en *Reagendada*. En una cita ya reprogramada, estos cambios tampoco modifican la fecha y hora del evento **Cita reagendada**.
- Si solo se cambió el **barbero**, la **Fecha original** puede coincidir con la fecha y hora vigentes de la cita.
- La línea de tiempo **no es un registro de todos los cambios**: si una cita se reprograma varias veces, muestra un solo evento **Cita reagendada**, correspondiente al último cambio. Tampoco indica quién hizo cada acción.
- En una **Ausencia**, el seguimiento no distingue si la marcó la recepción o el sistema.

> 📷 **[Apoyo visual pendiente — Figura 5.2.8-E]** Ejemplos de la sección *Seguimiento*: una cita *Reagendada*, una cita *Completada* que conserva el evento *Cita reagendada* y una con *Ausencia*.

**Cambios automáticos de estado**

El sistema aplica estos cambios sin intervención del personal. Los revisa cada minuto, por lo que pueden tardar un poco en reflejarse. La pantalla **Citas** del personal los muestra con su actualización automática, también cada minuto, así que pueden pasar cerca de dos minutos hasta que aparezcan; el cliente debe actualizar la página.

| Cuándo | Cambio | Qué debe hacer el personal |
|---|---|---|
| Llega la hora de inicio de un **servicio sin cita** | **Agendada** o **Reagendada** → **Iniciada** | Nada. Si el servicio no se realizará, debe cancelarlo **antes** de esa hora. |
| Pasan 10 minutos de la hora de inicio de una cita **sin check-in** (no aplica a servicios sin cita) | **Agendada** o **Reagendada** → **Ausencia** | Si el cliente llegó a tiempo, registrar su check-in **antes** de que se cumplan los 10 minutos. |
| Llega la hora de término de una cita **Iniciada** | **Iniciada** → **Completada** | Nada. No existe un botón para completar la cita. |

El sistema no envía ningún aviso al cliente cuando cambia el estado de su cita. El efecto de cada estado final en el programa de fidelidad se describe en *Efecto en el programa de fidelidad*, en el apartado [4.3.3](#433-estado-y-progreso-de-la-cita).

---

**C. Recepcionista: marcar una inasistencia**

Use esta opción cuando ya sepa que el cliente **no se presentará** y quiera cerrar la cita sin esperar el cambio automático. Esto libera el horario del barbero. Si no lo hace, el sistema marca la *Ausencia* por sí solo 10 minutos después de la hora de inicio, por lo que **no es obligatorio** usarla.

> **Importante:** la inasistencia **no se puede deshacer** y la cita ya no admitirá check-in. Puede marcarse desde la hora de inicio, **antes de que termine el plazo de 10 minutos** de tolerancia para la llegada. Si el cliente todavía puede llegar, no la marque.

**Requisitos:**

- La cita pertenece a **su sucursal**.
- Su estado es **Agendada** o **Reagendada**.
- **No** es un servicio sin cita.
- Ya llegó la **hora de inicio** programada.

**Procedimiento**

1. En el menú de navegación, presione **Citas** y ubique la cita.
2. Presione su fila para abrir **Detalle de la cita**.
3. Verifique el cliente, la fecha, el horario y el barbero.
4. Presione **Marcar inasistencia**, en la parte inferior de la ventana. Si abrió el detalle antes de la hora de inicio, el botón se habilita al llegar esa hora.
   - Mientras la ventana de check-in siga abierta, este botón aparece **junto al botón Check-in**. Asegúrese de presionar el correcto.
5. En la ventana **Confirmar inasistencia**, revise los datos del cliente, la fecha y el horario.
   - Si la cita incluye una recompensa, aparece el aviso **«Al confirmar, el cliente perderá el servicio gratis y todo el progreso acumulado: su contador de lealtad volverá a 0.»** (ver [4.7](#47-programa-de-fidelidad)).
6. Presione **Confirmar inasistencia**. Para regresar al detalle sin hacer cambios, presione **Volver**; para cerrar sin hacer cambios, presione la **X**.
7. Mientras se procesa, el botón muestra **Marcando...** y la ventana no puede cerrarse.

**Verificar el registro**

Si la operación es correcta:

1. La ventana se cierra y aparece el aviso **Cita marcada como inasistencia.** en la parte superior derecha.
2. El listado se actualiza y la cita aparece como **Ausencia**. Si tenía un filtro de **Estado** distinto de *Ausencia*, dejará de verse.
3. Al abrir el detalle, el seguimiento muestra **Cliente ausente** y el botón aparece deshabilitado con el texto **Inasistencia registrada**.

> 📷 **[Apoyo visual pendiente — Figura 5.2.8-F]** Ventana *Detalle de la cita* de la recepción con los botones *Check-in* y *Marcar inasistencia*.
>
> 📷 **[Apoyo visual pendiente — Figura 5.2.8-G]** Ventana *Confirmar inasistencia*, incluido el aviso de pérdida de recompensa.
>
> 📷 **[Apoyo visual pendiente — Figura 5.2.8-H]** Aviso de confirmación y detalle de la cita con *Inasistencia registrada* y el evento *Cliente ausente*.

**Errores frecuentes y cómo resolverlos**

*Situaciones al consultar el estado:*

| Situación | Causa | Qué hacer |
|---|---|---|
| El estado no cambió aunque ya pasó la hora. | El sistema aún no ha revisado la cita o la pantalla todavía no se ha actualizado. | **Personal:** con la pestaña visible, espere cerca de dos minutos. **Cliente:** espere cerca de un minuto y actualice la página. Si continúa igual, actualice la página y, si el estado no cambia, informe a la gerencia o a soporte (sección [7](#7-soporte-técnico)). |
| La cita aparece como **Ausencia**, pero el cliente sí asistió. | No se registró el check-in antes de cumplirse los 10 minutos, o la recepción marcó la inasistencia. | El estado es final y no puede corregirse. Para evitarlo, registre la llegada a tiempo (ver [5.2.6](#526-registrar-la-llegada-del-cliente-check-in)). |
| La cita aparece como **Completada**, pero el servicio no se realizó. | Se había registrado el check-in, o era un servicio sin cita que no se canceló antes de su hora de inicio. | El estado es final y no puede corregirse. Informe a la gerencia. |
| La cita está en **Citas pasadas**, pero su estado aún es *Agendada*, *Reagendada* o *Iniciada* (cliente). | Su horario ya terminó y la pantalla no muestra todavía el estado actualizado. | Espere cerca de un minuto y actualice la página. |
| No se encuentra una cita *Completada*, *Cancelada* o *Ausencia* de días anteriores (personal). | Sin fechas, el listado solo muestra de hoy a los próximos 30 días. | Defina el periodo en **Fecha de servicio**. |
| *No encontramos esta cita.* (cliente) | La cita no existe en el sistema. | Presione **Volver a mis citas** y selecciónela desde el listado. |
| *No se pudo cargar la cita.* (cliente) | Falla de conexión o del servidor, o la cita no corresponde a su cuenta. | Presione **Reintentar**. Si continúa, regrese a **Mis Citas** y verifique la cuenta con la que inició sesión. |

*Situaciones en las que **Marcar inasistencia** no está disponible.* En una computadora, al colocar el cursor sobre el botón deshabilitado puede aparecer el motivo.

| Situación o mensaje | Causa | Qué hacer |
|---|---|---|
| El botón no aparece. | Solo se muestra al **recepcionista**. | El gerente o asistente no puede marcar inasistencias. Solicítelo a la recepción de la sucursal o espere el cambio automático. |
| *Se habilita a partir de la hora programada de inicio.* | La cita aún no comienza. | Espere a la hora de inicio. Si el cliente avisó que no asistirá, puede cancelar la cita antes de esa hora (ver [5.2.5](#525-cancelar-una-cita)). |
| Ya es la hora, pero el botón sigue deshabilitado. | La hora del dispositivo puede ser incorrecta. | Compruebe la fecha y la hora del dispositivo, actualice la página y abra de nuevo la cita. |
| *Los walk-ins no se marcan como inasistencia.* | Es un servicio sin cita. | Si no se realizará y aún no llega su hora de inicio, cancélelo (ver [5.2.7](#527-registrar-un-servicio-sin-cita)). |
| *Solo se pueden marcar citas agendadas o reagendadas.* | La cita está *Iniciada*, *Completada* o *Cancelada*. | Revise el seguimiento para saber qué ocurrió. |
| *Esta cita ya está marcada como inasistencia.* | La *Ausencia* ya fue registrada. | No se requiere ninguna acción. |

*Mensajes que pueden aparecer al confirmar la inasistencia.* Se muestran dentro de la ventana **Confirmar inasistencia**. Si el sistema detecta que la cita ya cambió de estado, el botón puede mostrar **Cita ya cerrada**; en ese caso, cierre la ventana y actualice la página.

| Mensaje | Significado | Qué hacer |
|---|---|---|
| *Solo se pueden marcar como inasistencia las citas agendadas o reprogramadas.* | La cita ya cambió de estado; por ejemplo, otra persona registró la llegada o la canceló, o el sistema ya la marcó como *Ausencia*. | Actualice la página y revise el estado actual. |
| *La cita ya no se puede marcar como inasistencia.* | La cita cambió mientras se procesaba la solicitud. | Actualice la página y revise la cita. |
| *La cita no se puede marcar como inasistencia antes de su hora de inicio.* | Todavía no llega la hora de inicio; la hora del dispositivo puede estar adelantada. | Revise la hora del dispositivo y espere a la hora de inicio. |
| *Los servicios sin cita no se pueden marcar como inasistencia.* | Es un servicio sin cita. | No es posible marcarlo como inasistencia. |
| *No tienes permiso para marcar esta cita como inasistencia.* | La cuenta no es de recepción o la cita pertenece a otra sucursal. | Verifique la cuenta con la que inició sesión. Si el problema continúa, contacte al gerente o a soporte. |
| *La cita no existe.* | La cita ya no existe en el sistema. | Actualice la página y vuelva a buscarla. |
| *No se pudo marcar la cita como inasistencia.* | Mensaje general ante un error inesperado. | Actualice la página, revise el estado de la cita e intente de nuevo si corresponde. |
| *No se pudo conectar con el servidor. Revisa tu conexión e intenta de nuevo.* | No hubo conexión con el servidor. | Revise su conexión. Antes de repetir, actualice la página y compruebe si la cita ya aparece como *Ausencia*. |
| El sistema le pide iniciar sesión nuevamente. | La sesión expiró. | Inicie sesión (ver [3.4](#34-expiración-de-la-sesión)) y compruebe el estado de la cita antes de repetir la acción. |

Si el problema persiste, consulte la sección [7. Soporte técnico](#7-soporte-técnico).

**Recomendaciones de uso**

- **Personal:** al comenzar la jornada, filtre **Fecha de servicio** con el día de hoy en ambas fechas para dar seguimiento a las citas del día.
- **Personal:** antes de tomar una decisión que no pueda deshacerse sobre una cita, en especial cerca de su hora de inicio, actualice la página. La actualización automática no avisa cuando falla.
- **Personal:** antes de cerrar la jornada, revise las citas del día y confirme que sus estados correspondan con lo ocurrido. Comunique las diferencias a la gerencia.
- **Recepción:** antes de marcar una inasistencia, confirme que el cliente **no esté en la barbería** y que no haya avisado que viene en camino dentro de la tolerancia.
- **Recepción:** si no tiene certeza, **no marque la inasistencia**; el sistema lo hará al terminar el plazo si no se registra el check-in.
- **Recepción:** si el cliente llega después de que la cita quedó en *Ausencia* y desea atenderse, puede registrar un **servicio sin cita**, siempre que quede disponibilidad ese día (ver [5.2.7](#527-registrar-un-servicio-sin-cita)).
- **Cliente:** si no podrá asistir, **cancele o reprograme su cita con al menos 8 horas de anticipación**, para no dejarla pasar como *Ausencia*.
- **Cliente:** si el estado de una cita no corresponde con lo ocurrido, comuníquese con la barbería.

### 5.3 Obtener una recomendación de corte

**Perfil:** Cliente. El personal no cuenta con esta función. Para conocer cómo funciona la recomendación y qué reglas la rigen, consulte el apartado [4.6](#46-recomendación-personalizada-de-cortes). La recomendación es una **guía de apoyo**: no agenda una cita ni limita los servicios que puede reservar.

**Antes de comenzar:**

- Tenga una fotografía de su rostro, o un dispositivo con cámara para tomarla. La foto debe mostrar su **rostro y cabello**, de preferencia **de frente, con buena iluminación y sin gorra ni lentes**.
- Si sube un archivo, use una imagen en formato **JPG (JPEG), PNG o WEBP**, de **máximo 5 MB**. La pantalla permite elegir otros formatos de imagen (por ejemplo, GIF o HEIC), pero el análisis no los acepta.
- Cuente con una conexión estable a internet.
- Tenga en cuenta que, además de la foto y sus preferencias, la recomendación considera la **edad** y el **género** registrados en su cuenta.

> **Importante:** la plataforma conserva únicamente la **última foto que subió**. Cada foto nueva **reemplaza** a la anterior.

---

**A. Abrir la función y agregar la foto**

1. En el menú de navegación, presione **Recomendación de corte**. En teléfonos y tabletas, abra primero el menú ☰.
2. La pantalla contiene dos secciones: **Nueva recomendación** y **Recomendaciones anteriores**. En pantallas amplias aparecen lado a lado; en pantallas más pequeñas, el historial se encuentra debajo del formulario.
3. En **Nueva recomendación**, agregue la foto con **una** de las siguientes opciones.

> 📷 **[Apoyo visual pendiente — Figura 5.3-A]** Pantalla *Recomendación de corte* con el formulario *Nueva recomendación* vacío y la sección *Recomendaciones anteriores*.

**Opción 1 — Subir una foto del dispositivo**

1. Presione **Subir foto** y seleccione el archivo. En una computadora, también puede **arrastrar** la imagen hasta la zona de la foto.
2. Revise la vista previa. Para elegir otra imagen, presione **Cambiar foto** y repita el paso anterior.

**Opción 2 — Tomar una foto con la cámara**

1. Presione **Usar cámara**.
2. Si el navegador solicita permiso para usar la cámara, **permítalo**.
3. Espere a que desaparezca el texto **Iniciando cámara...** y aparezca la imagen. En los dispositivos con varias cámaras, la plataforma solicita la **frontal**.
4. Ubique su rostro de frente y presione **Tomar foto**. Para cerrar la cámara sin tomar la foto, presione **Cancelar**.
5. Revise la vista previa. Si no le convence, presione **Cambiar foto** y repita la toma.

**Opción 3 — Usar la última foto subida**

1. Marque la casilla **Usar la última foto subida**.
2. La zona de la foto se sustituye por el aviso *Se usará la última foto que subiste*. Para volver a elegir una foto, desmarque la casilla.

La casilla solo aparece si ya tiene al menos una recomendación en su historial. Esta opción **no muestra una vista previa** de la foto guardada. Corresponde a la última que se subió, **aunque la solicitud en la que la usó haya fallado**. Si no está seguro de cuál es, suba una foto nueva.

> 📷 **[Apoyo visual pendiente — Figura 5.3-B]** Zona de la foto con los botones *Subir foto* y *Usar cámara*, y la vista de la cámara con los botones *Tomar foto* y *Cancelar*.
>
> 📷 **[Apoyo visual pendiente — Figura 5.3-C]** Vista previa de la foto con el botón *Cambiar foto*, y formulario con la casilla *Usar la última foto subida* marcada.

---

**B. Escribir las preferencias y solicitar la recomendación**

1. Si lo desea, en **Preferencias (opcional)** describa lo que busca: largo, estilo, mantenimiento u ocasión. Admite hasta **500 caracteres**; el contador indica cuántos ha escrito. Por ejemplo: *«Quiero un corte corto, fácil de peinar y adecuado para la oficina»*.
2. Presione **Obtener recomendación**.
3. Mientras se procesa, el botón muestra **Generando recomendación...** y permanece deshabilitado. El análisis puede tardar. **No cierre ni recargue la página** y espere a que aparezca el resultado.
4. Al terminar, se abre la ventana **Tu recomendación**.

El sistema trata sus preferencias como un **requisito**: si ningún corte disponible es compatible con ellas, no le propone el más parecido, sino que le informa que no encontró uno adecuado.

> 📷 **[Apoyo visual pendiente — Figura 5.3-D]** Formulario con la foto y las preferencias capturadas, y botón con el texto *Generando recomendación...*.

---

**C. Interpretar el resultado**

La ventana **Tu recomendación** puede mostrar uno de dos resultados.

**Resultado 1 — Cortes recomendados**

| Elemento | Cómo interpretarlo |
|---|---|
| **Cortes sugeridos** (etiquetas en la parte superior) | Cortes del catálogo propuestos para usted, ordenados **del más al menos adecuado** según el análisis. |
| **Mensaje de la recomendación** (texto debajo de los cortes) | Resumen de la recomendación. |
| **Por qué** | Razones de la propuesta, por ejemplo, la relación del corte con la forma de su rostro, las características visibles en la foto y sus preferencias. |
| **Confianza** | Porcentaje orientativo que el sistema asigna a su propia recomendación. No garantiza el resultado del corte. |

Para ver cómo es un corte:

1. Presione una etiqueta que tenga el **ícono de ojo**. Se muestra la foto de referencia del corte.
2. Para ocultarla, presione de nuevo la misma etiqueta. Para ver otro corte, presione su etiqueta.

El ícono puede tardar unos momentos en aparecer mientras se carga la imagen. Si un corte no lo muestra, solo está disponible su nombre. Las fotos son **de referencia**: no simulan cómo se verá el corte en usted.

En cuanto a la **confianza**, un porcentaje **bajo** puede indicar que la foto limitó el análisis, por ejemplo, porque está borrosa, el rostro está parcialmente cubierto o no está de frente. En ese caso, considere generar otra recomendación con una foto mejor. El valor es una estimación del servicio de análisis y puede variar.

**Resultado 2 — Ningún corte adecuado**

La ventana muestra el mensaje **«Ninguno de los cortes existentes parece ajustarse a tus preferencias, te sugerimos hablar directamente con tu barbero»** y, debajo, el **Motivo**. Este resultado **no es un error**. Puede:

1. Leer el **Motivo** para identificar qué preferencia no pudo cumplirse.
2. Cerrar la ventana, ajustar las **Preferencias** y solicitar otra recomendación.
3. Comentar su idea directamente con su barbero.

**Cerrar la ventana y volver a intentar**

- Para cerrar el resultado, presione la **X**, haga clic fuera de la ventana o presione la tecla **Esc**. Podrá consultarlo de nuevo en **Recomendaciones anteriores**.
- Después de generar una recomendación, la foto elegida y las preferencias permanecen en el formulario mientras no salga de la página ni la recargue.
- Para probar **otras preferencias con la misma foto**, marque **Usar la última foto subida**, modifique el texto y presione **Obtener recomendación**. Así evita volver a subirla y que el sistema identifique de nuevo la forma de su rostro. Si no marca la casilla y la foto sigue en la vista previa, se vuelve a subir.
- Cada solicitud genera un resultado nuevo, que puede ser distinto del anterior aunque use los mismos datos.

> 📷 **[Apoyo visual pendiente — Figura 5.3-E]** Ventana *Tu recomendación* con los cortes sugeridos, la foto de referencia de un corte, la explicación y la confianza.
>
> 📷 **[Apoyo visual pendiente — Figura 5.3-F]** Ventana *Tu recomendación* con el resultado de ningún corte adecuado y su *Motivo*.

---

**D. Consultar el historial de recomendaciones**

1. En la página **Recomendación de corte**, ubique la sección **Recomendaciones anteriores**.
2. Identifique la recomendación que busca. Se ordenan de la **más reciente a la más antigua** y cada una muestra:
   - la **fecha** en que se solicitó, y
   - los **nombres de los cortes** sugeridos o el texto **Sin corte adecuado**. Los cortes dados de baja siguen apareciendo. Si el sistema ya no conserva ninguno de los cortes sugeridos, puede aparecer solo la palabra **Recomendación**.
3. Presione la recomendación para **desplegarla**. Según el resultado, verá:
   - los cortes sugeridos, el texto bajo el título **Recomendación**, el apartado **Por qué** y la **Confianza**; o
   - el **Motivo** por el que ningún corte resultó adecuado.
4. Para ampliar la foto de un corte, presione su etiqueta con el **ícono de ojo**. Para cerrar la imagen, haga clic o toque **fuera de la ventana**, o presione la tecla **Esc**.
5. Presione de nuevo la recomendación para **contraerla**.

El historial no muestra la **foto** ni las **preferencias** que usó en cada solicitud. Tampoco permite eliminar recomendaciones. Las solicitudes que terminaron en error no aparecen.

> 📷 **[Apoyo visual pendiente — Figura 5.3-G]** Sección *Recomendaciones anteriores* con una recomendación desplegada y otra con *Sin corte adecuado*.
>
> 📷 **[Apoyo visual pendiente — Figura 5.3-H]** Foto ampliada de un corte, abierta desde el historial.

---

**Errores frecuentes y cómo resolverlos**

*Al agregar la foto.* Los mensajes aparecen en la zona de la foto o debajo de ella.

| Situación o mensaje | Causa | Qué hacer |
|---|---|---|
| *Sube o toma una foto para continuar.* | Presionó **Obtener recomendación** sin agregar una foto ni marcar la casilla para usar la anterior. | Agregue una foto o marque **Usar la última foto subida**, si está disponible. |
| *El archivo debe ser una imagen.* | El archivo elegido no es una imagen. | Elija una imagen JPG, PNG o WEBP. |
| *La imagen no debe pesar más de 5 MB.* | El archivo supera el tamaño permitido. | Reduzca su tamaño o resolución, o elija otra foto. |
| *Permiso de cámara denegado. Habilítalo en tu navegador o sube una foto.* | El navegador no tiene permiso para usar la cámara. | Habilite el permiso en el navegador y vuelva a abrir la cámara, o suba una foto. |
| *No se encontró ninguna cámara en este dispositivo.* | No se detectó una cámara. | Suba una foto. |
| *La cámara está siendo usada por otra aplicación.* | Otro programa está utilizando la cámara. | Cierre ese programa e intente de nuevo, o suba una foto. |
| *Tu navegador no permite usar la cámara. Sube una foto en su lugar.* | El navegador no permite el acceso a la cámara desde la página. | Suba una foto o utilice un navegador compatible (ver [2.1](#21-navegador-web-compatible)). |
| *No se pudo acceder a la cámara.* | Ocurrió otro problema al abrir la cámara. | Presione **Volver** e intente de nuevo, o suba una foto. |
| No aparece la casilla **Usar la última foto subida**. | Aún no tiene recomendaciones en su historial, o este no pudo cargarse. | Suba o tome una foto. Si ya tenía recomendaciones, recargue la página. |

*Al generar la recomendación.*

| Mensaje | Causa probable | Qué hacer |
|---|---|---|
| *No pudimos usar tu última foto. Sube o toma una nueva para continuar.* | Al usar la foto guardada, esta no se encontró, no es válida o no permitió completar el análisis. | Suba o tome una foto nueva, de frente y bien iluminada. |
| *No se pudo generar la recomendación. Intenta de nuevo.* | Mensaje general. Puede deberse a un problema con la foto (formato no aceptado, archivo dañado o resolución demasiado grande, aunque pese menos de 5 MB); a que no se pudo completar la subida, por ejemplo, porque venció el permiso de 2 minutos; a una falla de los servicios de análisis o recomendación; a que no hay cortes activos en el catálogo, o a un error inesperado. | Intente de nuevo con una conexión estable. Si persiste, use otra foto en formato JPG, PNG o WEBP, de menor resolución, o tómela con **Usar cámara**; cambiar solo la extensión del nombre no convierte el formato. Si ocurre con distintas fotos, espere unos minutos y, si continúa, informe a la barbería o a soporte. |
| Otro texto que describe un problema con la foto o los datos; puede variar. | El servicio no obtuvo información suficiente para recomendar, por ejemplo, porque no se distinguen el rostro y el cabello. | Use otra foto, de frente, con buena luz y el rostro y cabello visibles. |
| *No se pudo conectar con el servidor. Revisa tu conexión e intenta de nuevo.* | No hubo conexión con el servidor o no fue posible enviar la foto. | Revise su conexión. **Antes de repetir**, recargue la página y compruebe en el historial si la recomendación se generó. |
| El sistema le pide iniciar sesión nuevamente. | La sesión expiró. | Inicie sesión (ver [3.4](#34-expiración-de-la-sesión)), revise el historial y, si la recomendación no aparece, repita el procedimiento. |

*Al consultar el historial.*

| Situación o mensaje | Causa | Qué hacer |
|---|---|---|
| *Cargando historial...* permanece en pantalla. | La consulta está tardando. | Espere unos momentos; si no termina, recargue la página. |
| *No se pudo cargar el historial. Intenta de nuevo.* o *No se pudo conectar con el servidor. Revisa tu conexión e intenta de nuevo.*, dentro del historial. | Falla de conexión o del servidor. | Revise su conexión y recargue la página. |
| *Aún no has generado ninguna recomendación. Sube una foto para obtener la primera.* | No tiene recomendaciones guardadas. | No es un error: genere la primera. |
| Una recomendación recién generada no aparece. | No se pudo guardar o el historial no se actualizó. | Recargue la página. Si no aparece, informe a soporte. |
| Un corte no muestra el ícono de ojo. | No tiene foto de referencia o la imagen no pudo cargarse. | Espere unos momentos o recargue la página. Puede consultar el corte con su barbero. |

Si el problema persiste, consulte la sección [7. Soporte técnico](#7-soporte-técnico). Si va a reportarlo, indique el mensaje exacto que apareció.

**Recomendaciones de uso**

- **Tome la foto de frente**, con el rostro y el cabello visibles, luz uniforme y sin gorra, lentes ni filtros. Procure que aparezca **solo usted**.
- **Escriba preferencias concretas**, como el largo deseado, el tiempo que quiere dedicar al peinado o la ocasión. Si pide demasiadas condiciones a la vez, es más probable que ningún corte las cumpla.
- Si obtiene **Sin corte adecuado**, quite o flexibilice alguna preferencia y vuelva a intentarlo.
- Use **Usar la última foto subida** para comparar distintas preferencias. **Suba una foto nueva** si cambió su apariencia, si la anterior no era clara o si la última que subió no era de usted.
- Antes de agendar, revise las fotos de referencia y **confirme el corte con su barbero**, quien puede valorar aspectos que una fotografía no muestra.
- Para mostrar el corte en la barbería, abra **Recomendaciones anteriores** desde su teléfono.
- La recomendación **no queda vinculada a ninguna cita**. Si desea atenderse, agende el servicio correspondiente (ver [5.2.1](#521-agendar-una-cita-cliente)) y mencione el corte a su barbero.

### 5.4 Recordatorios

**Perfil:** Cliente. El personal no cuenta con esta función. Para conocer cuándo se envían los avisos y qué citas los generan, consulte el apartado [4.4](#44-recordatorios-automáticos).

Los recordatorios llegan por **Telegram**, aproximadamente **24 horas** y **4 horas** antes de cada cita. Una vez vinculada la cuenta, el envío es **automático**: ni el cliente ni el personal deben hacer algo para que se envíen.

**Antes de comenzar:**

- Tenga **Telegram** instalado en su teléfono y una cuenta de Telegram activa.
- Inicie sesión en la plataforma con **su propia cuenta** de cliente.
- De preferencia, abra la plataforma en una **computadora u otro dispositivo**, para poder escanear el código QR con la cámara de su teléfono.

> **Importante:** el código QR es **personal**. La cuenta de Telegram desde la que se abra quedará vinculada a **su** cuenta de la plataforma y recibirá sus recordatorios; si ya había otra vinculada, la nueva la reemplaza. No comparta el código ni publique capturas de pantalla en las que aparezca.

---

**A. Vincular su cuenta de Telegram**

La vinculación se realiza una sola vez.

1. En el menú de navegación, presione **Recordatorios**. En teléfonos y tabletas, abra primero el menú ☰.
2. Mientras la plataforma consulta su cuenta, aparece el texto **Verificando estado...**.
3. Si su cuenta no está vinculada, se muestra el título **Vincula tu cuenta** con un **código QR**.
4. Abra la cámara de su teléfono, o un lector de códigos QR, y apunte al código.
5. Abra el enlace que detecte el teléfono. Se mostrará en Telegram la conversación con el bot de Mr. Barber.
6. En Telegram, presione **Iniciar**. Según el idioma de la aplicación, el botón puede decir **Start**.
7. Espere el mensaje de confirmación del bot. Lo saluda por su nombre, indica que la cuenta quedó vinculada y que recibirá un aviso **24 horas** y **4 horas** antes de cada cita.
8. Regrese a la plataforma y compruebe la vinculación con el procedimiento B.

La pantalla no ofrece un enlace que pueda presionar; la vinculación se hace a través del código QR. Si solo dispone de su teléfono, puede tomar una captura de pantalla y abrirla con un lector que reconozca códigos QR en imágenes, si su teléfono cuenta con esa función. Elimine la captura al terminar.

> 📷 **[Apoyo visual pendiente — Figura 5.4-A]** Menú del cliente con la opción *Recordatorios* y pantalla *Vincula tu cuenta* con el código QR (cubra u oculte el código en la captura).
>
> 📷 **[Apoyo visual pendiente — Figura 5.4-B]** Conversación con el bot de Mr. Barber: botón *Iniciar* y mensaje de confirmación de la vinculación.

---

**B. Comprobar que la vinculación se completó**

1. Regrese a la pestaña o ventana donde tiene abierta la plataforma. La pantalla **Recordatorios** consulta el estado automáticamente al volver a ella.
2. Si todavía muestra el código QR, presione **Ya escanee el código**. Mientras se realiza la consulta, el botón muestra **Verificando...**.
3. La vinculación está completa cuando aparecen la etiqueta **Notificaciones Activas**, el título **Telegram vinculado** y la confirmación de que recibirá recordatorios 24 y 4 horas antes de cada cita.

Si la pantalla no cambia, no se muestra ningún mensaje de error: consulte la tabla de errores frecuentes. Puede volver a **Recordatorios** en cualquier momento para revisar si su cuenta sigue vinculada.

La etiqueta **Notificaciones Activas** indica que la cuenta tiene un Telegram vinculado, pero no comprueba que los mensajes puedan entregarse. Por ejemplo, la etiqueta se conserva aunque usted bloquee el bot.

> **Nota:** una vez vinculada la cuenta, la plataforma ya no muestra el código QR y no ofrece opciones para **desvincular** Telegram ni para **cambiar** la cuenta vinculada. Si cambió de cuenta de Telegram o vinculó una equivocada, consulte la sección [7. Soporte técnico](#7-soporte-técnico).

> 📷 **[Apoyo visual pendiente — Figura 5.4-C]** Pantalla *Recordatorios* con la etiqueta *Notificaciones Activas* y el mensaje *Telegram vinculado*.

---

**C. Revisar un recordatorio y actuar**

1. En Telegram, abra la conversación con el bot de Mr. Barber.
2. Revise el mensaje **Recordatorio de Cita - Mr. Barber**, que incluye:
   - su nombre;
   - el tiempo de anticipación del aviso (**24 horas** o **4 horas**), y
   - el **día y la hora** de la cita.
3. El mensaje **no indica la sucursal, el barbero ni los servicios**. Para consultarlos, ingrese a **Mis Citas** y abra el detalle de la cita (ver [5.2.3](#523-consultar-y-filtrar-citas)).
4. Actúe según su situación:

| Situación | Qué hacer |
|---|---|
| **Asistirá** a la cita | No necesita responder ni confirmar. Preséntese a la hora programada y registre su llegada con el personal. |
| Necesita **reprogramar o cancelar** y faltan **8 horas o más** | Hágalo desde **Mis Citas** (ver [5.2.4](#524-editar-o-reprogramar-una-cita) y [5.2.5](#525-cancelar-una-cita)). |
| Necesita **reprogramar o cancelar** y faltan **menos de 8 horas** | Ya no puede hacerlo desde su cuenta. Comuníquese con la barbería para que el personal le ayude. |

> **Importante:** el aviso de **24 horas** es el que le permite hacer cambios por su cuenta. Cuando llega el aviso de **4 horas**, el plazo de 8 horas ya terminó, aunque el mensaje invite a reprogramar o cancelar desde la plataforma.

Responder al mensaje en Telegram **no confirma, cambia ni cancela** la cita.

**Qué ocurre si la cita cambia**

- **Si cambia la fecha o la hora**, los avisos se calculan con el nuevo horario. Los mensajes enviados antes permanecen en Telegram con el horario anterior: tome como referencia lo que muestre **Mis Citas**.
- **Si solo cambia el barbero, los servicios o las notas**, no se repite un aviso que ya se había enviado.
- **Si la cita se cancela**, dejan de enviarse sus recordatorios. No se envía un mensaje para avisar de la cancelación.

**Citas con poca anticipación**

- Si al agendar o reprogramar faltan **menos de 23 horas y 30 minutos**, no recibirá el aviso de 24 horas.
- Si faltan **menos de 3 horas y 30 minutos**, no recibirá ningún aviso.
- Durante los **15 minutos por encima de cada límite**, el aviso **no está garantizado**: que llegue o no depende del momento en que el sistema realice su siguiente revisión. Esto ocurre con el aviso de 24 horas si faltan entre **23 horas y 30 minutos** y **23 horas y 45 minutos**, y con el de 4 horas si faltan entre **3 horas y 30 minutos** y **3 horas y 45 minutos**.

> 📷 **[Apoyo visual pendiente — Figura 5.4-D]** Ejemplo de recordatorio de cita recibido en Telegram (sin datos personales reales).

---

**Errores frecuentes y cómo resolverlos**

*Al vincular la cuenta.*

| Situación o mensaje | Causa probable | Qué hacer |
|---|---|---|
| *Verificando estado...* no desaparece. | La consulta de su cuenta está tardando. | Revise su conexión y recargue la página. |
| El código queda en *Generando QR...* | La plataforma no pudo generar el código. | Recargue la página. Si persiste, contacte a soporte. |
| Al escanear, no se abre la conversación en Telegram. | Telegram no está instalado o el lector no abrió el enlace. | Instale o actualice Telegram y vuelva a escanear. Pruebe con otro lector de códigos QR. |
| El bot solo le da la bienvenida y le pide escanear el código. | Abrió el bot directamente, sin el enlace del código QR. | Vuelva a **Recordatorios** y escanee el código. |
| *El enlace de vinculación no es válido. Genera un nuevo código QR desde tu cuenta.* | El enlace está incompleto o fue modificado. | Recargue **Recordatorios** y escanee el código nuevamente. |
| *No encontramos tu cuenta de cliente en el sistema.* | El código no corresponde a una cuenta de cliente existente. | Inicie sesión con su cuenta de cliente y escanee el código que se muestre. |
| *Ocurrió un error al vincular tu cuenta. Intenta escanear el código nuevamente.* | Ocurrió una falla al guardar la vinculación. | Espere unos minutos y vuelva a escanear. Si persiste, contacte a soporte. |
| El bot no responde después de presionar **Iniciar**. | Problema de conexión o el servicio del bot no está disponible. | Revise su conexión e intente más tarde. Si persiste, contacte a soporte. |
| La pantalla sigue mostrando el código después de la confirmación del bot. | La pantalla no se ha actualizado, no pudo consultar su cuenta o abrió un código de otra cuenta. | Presione **Ya escanee el código** o recargue la página. Compruebe que la sesión abierta sea la suya. |

*Al esperar un recordatorio.*

| Situación | Causa probable | Qué hacer |
|---|---|---|
| El aviso no llegó a la hora exacta. | El sistema revisa las citas cada 15 minutos. | Una diferencia de algunos minutos es normal. |
| No llegó ningún aviso. | La cuenta no está vinculada, el bot está bloqueado, la cita no cumple las condiciones o se agendó con poca anticipación. | Revise **Recordatorios** y el estado de la cita en **Mis Citas**; compruebe que no haya bloqueado el bot. Consulte las condiciones en [4.4](#44-recordatorios-automáticos). |
| Solo llegó el aviso de 4 horas. | Agendó o reprogramó con poca anticipación, o vinculó su cuenta cuando el primer aviso ya no correspondía. | No es necesario hacer nada. |
| Los mensajes llegan a otra cuenta de Telegram. | La cuenta se vinculó desde ese Telegram. | Contacte a soporte; la pantalla no permite cambiar la vinculación. |
| El horario del mensaje no coincide con **Mis Citas**. | La cita cambió después de que se envió el mensaje. | Tome como referencia **Mis Citas**. Si tiene dudas, comuníquese con la barbería. |

Si el problema persiste, consulte la sección [7. Soporte técnico](#7-soporte-técnico). Si va a reportarlo, indique el mensaje exacto que apareció y la fecha y hora de la cita afectada.

**Recomendaciones de uso**

*Para el cliente:*

- **Vincule Telegram antes de agendar**, para poder recibir los dos avisos desde su primera cita.
- Conserve la conversación con el bot y **no lo bloquee**. Active las notificaciones de Telegram en su teléfono; puede silenciar otras conversaciones, pero evite silenciar la de Mr. Barber.
- Al recibir el aviso de 24 horas, **confirme que podrá asistir**. Si necesita hacer cambios, realícelos de inmediato.
- No dependa únicamente de los recordatorios: consulte **Mis Citas** para verificar sus próximas citas.

*Para el personal:*

- Al atender o agendar a un cliente registrado, **invítelo a activar sus recordatorios**. La vinculación debe hacerla el cliente desde su cuenta.

### 5.5 Mi perfil

**Perfil:** Cliente. El personal no cuenta con esta pantalla. En **Mi perfil**, el cliente puede consultar y actualizar sus datos personales, cambiar su contraseña, cerrar sesión y eliminar su cuenta.

**Antes de comenzar:**

- Inicie sesión con su cuenta de cliente (ver [3.3](#33-proceso-de-inicio-de-sesión)).
- Si va a cambiar su correo o teléfono, verifique que el nuevo dato sea correcto y que no esté registrado en otra cuenta.
- Si va a eliminar su cuenta, lea primero el procedimiento E completo: la eliminación **no se puede deshacer**.

---

**A. Consultar sus datos**

1. En el menú de navegación, presione **Mi Perfil**. En teléfonos y tabletas, abra primero el menú ☰.
2. En la primera tarjeta aparecen sus iniciales, su nombre y la etiqueta **Cliente**, junto con los siguientes datos:

| Campo | Contenido |
|---|---|
| **Nombre Completo** | Nombre y apellido de la cuenta. |
| **Correo electrónico** | Correo con el que inicia sesión. |
| **Teléfono** | Número registrado. Si no tiene uno, aparece **Sin teléfono**. |
| **Fecha de nacimiento** | Fecha en formato día/mes/año. |
| **Género** | **Femenino**, **Masculino** u **Otro**. |

Debajo de sus datos se encuentran los botones **Cambiar Contraseña** y **Actualizar Datos**. Después aparece la tarjeta **Programa de lealtad** y, más abajo, las opciones **Cerrar Sesión** y **Eliminar Cuenta**.

3. En la tarjeta **Programa de lealtad**, consulte cuántas citas completadas lleva, cuántas le faltan para obtener un servicio gratis y si tiene una recompensa disponible o ya agendada. El contenido de la tarjeta se explica en el apartado [4.7](#47-programa-de-fidelidad).

Esta pantalla no muestra el historial de citas.

> 📷 **[Apoyo visual pendiente — Figura 5.5-A]** Pantalla *Mi perfil* completa, con datos ficticios.

---

**B. Actualizar sus datos personales**

1. En **Mi perfil**, presione **Actualizar Datos**.
2. Se abre la ventana **Editar usuario**, con sus datos actuales.
3. Modifique los campos necesarios. Los marcados con asterisco (`*`) son obligatorios.

| Campo | Cómo llenarlo |
|---|---|
| **Nombre \*** | Al menos 2 caracteres. |
| **Apellido \*** | Al menos 2 caracteres. |
| **Teléfono** | Exactamente 10 dígitos, sin espacios ni guiones. Es opcional; para quitarlo, deje el campo vacío. |
| **Fecha de nacimiento** | Formato *dd/mm/aaaa*. Puede escribir solo los números, ya que las diagonales se agregan solas, o elegir la fecha con el ícono de calendario. No puede ser futura ni anterior a 1900. |
| **Género** | Seleccione **Femenino**, **Masculino** u **Otro**. |
| **Correo Electrónico \*** | Formato `usuario@dominio.com`. No puede pertenecer a otra cuenta. |

4. Revise la información y presione **Actualizar Usuario**.
5. Mientras se guardan los cambios, el botón muestra **Actualizando...**.
6. Al terminar, la ventana se cierra, aparece el mensaje **Usuario actualizado correctamente.** y la pantalla muestra los nuevos datos.

Para salir **sin guardar**, presione **Cancelar** o la **X**, haga clic fuera de la ventana o presione la tecla **Esc**. Los cambios se descartan sin pedir confirmación.

**Efectos de los cambios**

- **Correo electrónico:** en los siguientes inicios de sesión, use el correo **nuevo**.
- **Fecha de nacimiento y género:** las siguientes recomendaciones de corte consideran los datos actualizados (ver [5.3](#53-obtener-una-recomendación-de-corte)).
- **Fecha de nacimiento:** no es posible dejarla sin valor. Si borra el campo y guarda, se conserva la fecha anterior.

> 📷 **[Apoyo visual pendiente — Figura 5.5-B]** Ventana *Editar usuario* y mensaje *Usuario actualizado correctamente.*

---

**C. Cambiar su contraseña**

1. En **Mi perfil**, presione **Cambiar Contraseña**.
2. En **Nueva contraseña**, escriba una contraseña que tenga:
   - al menos **8 caracteres**;
   - al menos **una letra mayúscula**, y
   - al menos **un número**.
3. Escríbala de nuevo en **Confirmar nueva contraseña**. Puede usar el ícono de ojo de cada campo para mostrarla u ocultarla.
4. Presione **Cambiar contraseña**. Mientras se guarda, el botón muestra **Actualizando...**.
5. Al terminar, aparece el mensaje **Contraseña actualizada correctamente.**
6. En el siguiente inicio de sesión, use la contraseña nueva.

La ventana **no solicita la contraseña actual**. Al cambiarla, la sesión en la que realiza el cambio permanece abierta, y las sesiones que tenga en otros dispositivos **no se cierran de inmediato**: pueden continuar activas hasta que expiren (ver [3.4](#34-expiración-de-la-sesión)).

> **Importante:** como no se pide la contraseña actual, cualquier persona con acceso a su sesión abierta puede cambiarla. **Cierre sesión** cuando use un equipo compartido o público.

Si olvidó su contraseña y no tiene una sesión abierta, consulte [3.6](#36-recuperación-de-contraseña).

> 📷 **[Apoyo visual pendiente — Figura 5.5-C]** Ventana *Cambiar contraseña* con los campos ocultos.

---

**D. Cerrar sesión desde el perfil**

1. En la tarjeta **Cerrar Sesión**, presione el botón **Cerrar Sesión**.
2. En la ventana **¿Cerrar sesión?**, presione **Sí, cerrar sesión**. Para permanecer en la plataforma, presione **Cancelar**.

También puede cerrar sesión desde el menú de navegación (ver [3.5](#35-cierre-de-sesión)).

> 📷 **[Apoyo visual pendiente — Figura 5.5-D]** Ventana *¿Cerrar sesión?* abierta desde el perfil.

---

**E. Eliminar su cuenta**

> **Importante:** esta acción es **permanente**. No hay forma de recuperar la cuenta desde la plataforma.

Solo puede eliminar su cuenta si **no tiene citas pendientes** (**Agendadas** o **Reagendadas**) **ni en curso** (**Iniciadas**).

**Qué pierde al eliminar la cuenta**

- Sus datos de acceso y datos de perfil: ya no podrá iniciar sesión con esa cuenta.
- El acceso a su **historial de citas**.
- Su avance en el **programa de fidelidad**, incluidas las recompensas que no haya utilizado.
- Su historial de **recomendaciones de corte**.
- La vinculación con **Telegram** para recibir recordatorios.

La barbería **conserva registros de las citas**, incluido el correo que tenía la cuenta al agendarlas, aunque ya no queden ligados a ella.

**Antes de eliminarla**

1. Ingrese a **Mis Citas** y revise la pestaña **Próximas citas**.
2. Compruebe que no tenga citas **Agendadas**, **Reagendadas** o **Iniciadas**. Mientras tenga alguna, la plataforma **no le permitirá eliminar la cuenta**.
3. Si no va a asistir a una cita pendiente, **cancélela** (ver [5.2.5](#525-cancelar-una-cita)). La plataforma **no cancela sus citas automáticamente**. Si va a asistir, elimine la cuenta después de que la cita haya concluido.
4. Si necesita cancelar una cita, pero faltan menos de 8 horas, comuníquese con la barbería. Si tiene una cita **en curso**, espere a que concluya.
5. Anote o guarde la información que quiera conservar, por ejemplo, los cortes que le recomendaron.

**Cómo eliminarla**

1. En **Mi perfil**, en la tarjeta **Eliminar Cuenta**, presione **Eliminar Cuenta**.
2. Lea la advertencia de la ventana **¿Eliminar cuenta permanentemente?**.
3. En el campo de confirmación, escriba **ELIMINAR**, en mayúsculas y sin espacios adicionales. El botón **Sí, eliminar cuenta** permanece deshabilitado mientras el texto no coincida.
4. Presione **Sí, eliminar cuenta**. Mientras se procesa, el botón muestra **Eliminando...**.
5. Si **tiene citas pendientes o en curso**, la cuenta **no se elimina** y aparece un mensaje que explica el motivo. Su cuenta, sus datos y sus citas se conservan. Presione **Cancelar** para cerrar la ventana, revise los pasos de **Antes de eliminarla** y vuelva a intentarlo cuando ya no tenga esas citas.
6. Si no las tiene, al terminar se cierra la sesión y la plataforma lo lleva a la página principal.

Para conservar la cuenta, presione **Cancelar** antes de confirmar. También puede cerrar la ventana haciendo clic fuera de ella o presionando la tecla **Esc**.

Después puede registrarse de nuevo, incluso con el mismo correo (ver [3.2](#32-registro-de-un-cliente-nuevo)). La cuenta nueva **no recupera** las citas, recompensas ni recomendaciones de la anterior.

> 📷 **[Apoyo visual pendiente — Figura 5.5-E]** Ventana *¿Eliminar cuenta permanentemente?* con el campo de confirmación vacío y el botón deshabilitado.

---

**Errores frecuentes y cómo resolverlos**

Al **actualizar los datos** y al **eliminar la cuenta**, algunos mensajes del servidor todavía se muestran en **inglés**; en las tablas se citan tal como aparecen en pantalla.

*Al actualizar los datos.*

| Situación o mensaje | Causa | Qué hacer |
|---|---|---|
| *El nombre es obligatorio.* / *El apellido es obligatorio.* / *El correo es obligatorio.* | Un campo obligatorio está vacío. | Complete el campo indicado. |
| *Debe tener al menos 2 caracteres.* | El nombre o apellido es demasiado corto. | Escriba al menos 2 caracteres. |
| *Debe tener 10 dígitos.* | El teléfono tiene menos o más dígitos, espacios u otros símbolos. | Escriba exactamente 10 dígitos o deje el campo vacío. |
| *El correo no es válido.* | El correo no tiene el formato esperado. | Revise que esté escrito como `usuario@dominio.com`. |
| *Usa el formato dd/mm/aaaa.* | La fecha está incompleta o no existe en el calendario. | Corrija el día, mes y año. |
| *La fecha de nacimiento no puede ser en el futuro.* / *La fecha de nacimiento no es válida.* | La fecha es posterior a hoy o anterior a 1900. | Escriba su fecha de nacimiento correcta. |
| *Email is already registered* | El correo pertenece a otra cuenta. | Use otro correo. Si considera que le pertenece, contacte a soporte. |
| *Phone is already registered* | El teléfono pertenece a otra cuenta. | Revise el número, use otro o contacte a soporte. |
| Un texto técnico que contiene *"field"* y *"detail"*. | El servidor rechazó un dato. | El valor junto a *"field"* identifica el campo. Corríjalo; verifique, por ejemplo, que el nombre y apellido no sean solo espacios. |
| *No se pudo conectar con el servidor. Revisa tu conexión e intenta de nuevo.* | No hubo conexión con el servidor. | Revise su conexión. Recargue la página para comprobar sus datos antes de intentar de nuevo. |
| *No se pudo actualizar el usuario* u otro mensaje del servidor. | No se pudo completar la actualización. | Intente más tarde. Si persiste, contacte a soporte. |

*Al cambiar la contraseña.*

| Situación o mensaje | Causa | Qué hacer |
|---|---|---|
| *Debe capturar la nueva contraseña y su confirmación.* | Falta la nueva contraseña o su confirmación. | Complete los dos campos que aparecen. |
| *La contraseña debe tener al menos 8 caracteres, una mayúscula y un número.* | La contraseña no cumple los requisitos. | Ajústela según los requisitos. |
| *La confirmación no coincide con la nueva contraseña.* | Los dos campos son diferentes. | Escriba exactamente la misma contraseña en ambos. |
| *Ocurrió un error al actualizar la contraseña. Intente nuevamente.* | Falla de conexión o del servidor. | Revise su conexión e intente de nuevo. Si no sabe cuál contraseña quedó activa, pruebe primero la nueva al iniciar sesión. |

*Al eliminar la cuenta.*

| Situación o mensaje | Causa | Qué hacer |
|---|---|---|
| El botón **Sí, eliminar cuenta** está deshabilitado. | El texto de confirmación no es exactamente **ELIMINAR**. | Escríbalo en mayúsculas y sin espacios. |
| Un mensaje indica que no puede eliminar la cuenta porque tiene citas pendientes o en curso. | Tiene al menos una cita **Agendada**, **Reagendada** o **Iniciada**. | Revise **Mis Citas**. Cancele las citas pendientes a las que no asistirá o espere a que concluyan. Si no puede cancelar una porque faltan menos de 8 horas, comuníquese con la barbería. |
| *No se pudo conectar con el servidor. Revisa tu conexión e intenta de nuevo.* | No hubo respuesta del servidor. | Revise su conexión y recargue la página antes de intentar de nuevo; la solicitud pudo haberse procesado. |
| *No se pudo eliminar la cuenta. Intenta de nuevo.* u otro mensaje del servidor. | No se pudo completar la eliminación. | Intente más tarde. Si persiste, contacte a soporte. |

*En general.* Si aparece **Tu sesión expiró** o el sistema lo envía a la pantalla de inicio de sesión, ingrese de nuevo (ver [3.4](#34-expiración-de-la-sesión)) y revise en **Mi perfil** si el cambio se guardó.

Si el problema persiste, consulte la sección [7. Soporte técnico](#7-soporte-técnico). Si va a reportarlo, indique el mensaje exacto, pero **nunca comparta su contraseña**.

**Recomendaciones de uso**

- **Mantenga actualizados su correo y teléfono**, y revise que el correo esté bien escrito antes de guardar.
- **Registre correctamente su fecha de nacimiento y género**, ya que se consideran en las recomendaciones de corte.
- Use una **contraseña distinta** de las que utiliza en otros servicios y no la comparta.
- **Cierre sesión** al terminar en equipos compartidos o públicos.
- Si solo quiere dejar de usar la cuenta temporalmente, **cierre sesión en lugar de eliminarla**.

### 5.6 Historial del cliente

*(por desarrollar)*

### 5.7 Programa de fidelidad

**Perfil:** Cliente · Recepcionista · Gerente/Asistente. Para conocer cómo se acumula el avance, qué cubre la recompensa y en qué casos se conserva o se pierde, consulte el apartado [4.7](#47-programa-de-fidelidad).

En las pantallas, esta función aparece con el nombre **Programa de lealtad**. Funciona de forma **automática**: cada cita completada de un cliente registrado cuenta para el avance y, al reunir **6**, la siguiente cita que se agende incluye **un servicio gratis**, el más barato de la cita.

> **Importante:** no existe ninguna opción para **activar, canjear, asignar o quitar** la recompensa, ni para modificar el conteo de un cliente. Tampoco es posible guardarla para una cita posterior: se aplica a la primera cita que se agende cuando corresponde.

**Antes de comenzar:**

- El programa es solo para **clientes registrados**. Las citas de **visitantes** no cuentan ni reciben recompensa.
- **Cliente:** inicie sesión con su cuenta (ver [3.3](#33-proceso-de-inicio-de-sesión)).
- **Personal:** inicie sesión con su cuenta de recepción, gerencia o asistencia.

---

**A. Cliente: consultar su avance**

1. En el menú de navegación, presione **Mi Perfil**. En teléfonos y tabletas, abra primero el menú ☰.
2. Ubique la tarjeta **Programa de lealtad**, debajo de sus datos personales. Mientras se consulta su avance, la tarjeta muestra un indicador de carga.
3. Revise el texto **«N de 6 citas completadas»** y las **estrellas**: cada estrella rellena corresponde a una cita completada, hasta un máximo de 6.
4. Consulte la leyenda y los avisos para saber en qué situación se encuentra:

   | Lo que muestra la tarjeta | Qué significa | Qué puede hacer |
   |---|---|---|
   | **Faltan N citas** o **Falta 1 cita** | Todavía no alcanza la meta. | Agendar y asistir a sus citas con normalidad. |
   | **Meta alcanzada** o **+N citas extra acumuladas**, con la etiqueta **Recompensa disponible** | Su próxima cita incluirá un servicio gratis. | Presionar **Agendar cita** y seguir el procedimiento B. |
   | La etiqueta **Cita de recompensa abierta** | Ya tiene una cita pendiente con el servicio gratis. Las demás citas que agende mientras tanto serán normales. | Presionar **Ver mis citas** y ubicarla en **Próximas citas**; se distingue por la estrella (ver procedimiento E). |

5. Si desea consultar las reglas, presione **¿Cómo funciona el programa de lealtad?** Presiónelo de nuevo para ocultarlas.

El avance se actualiza al entrar a la página y al volver a la ventana del navegador. Una cita cuenta hasta que aparece como **Completada**, lo que ocurre de forma automática al llegar su hora de término (ver [4.3.3](#433-estado-y-progreso-de-la-cita)); registrar la llegada, por sí solo, todavía no la suma.

> 📷 **[Apoyo visual pendiente — Figura 5.7-A]** Tarjeta *Programa de lealtad* con el avance incompleto y la leyenda *Faltan N citas*.
>
> 📷 **[Apoyo visual pendiente — Figura 5.7-B]** Tarjeta con la etiqueta *Recompensa disponible* y el botón *Agendar cita*.
>
> 📷 **[Apoyo visual pendiente — Figura 5.7-C]** Tarjeta con la etiqueta *Cita de recompensa abierta* y el botón *Ver mis citas*.

---

**B. Cliente: agendar su cita con recompensa**

1. En la tarjeta **Programa de lealtad**, presione **Agendar cita**, o elija **Agendar Cita** en el menú de navegación.
2. Elija la sucursal, los servicios, el día y el horario como en cualquier cita (ver [5.2.1](#521-agendar-una-cita-cliente)). Puede elegir cualquier sucursal y barbero.
3. Antes de confirmar, revise el panel **Información de la cita**:
   - el aviso **«Esta cita incluye un servicio gratis»**, con el nombre del servicio y el importe que se descuenta;
   - el servicio gratuito con su precio tachado y la palabra **Gratis**, y
   - el **Total a pagar**, junto al total original tachado.
4. Presione **Agendar Cita**.
5. En la ventana **Cita agendada**, compruebe que aparezcan la etiqueta **Incluye un servicio gratis**, el servicio gratuito y el total a pagar.
6. Presione **Ver mis citas** para ir al listado, o **Agendar otra** para volver al formulario. La siguiente cita que agende en ese momento será normal.
7. El día de la cita, asista y pague en la barbería el **total a pagar**. Si el servicio gratuito era el único de la cita, el total es de cero.

> **Importante:** si no podrá asistir, **cancele la cita con 8 horas o más de anticipación** (ver [5.2.5](#525-cancelar-una-cita)): conservará la recompensa. Si no se presenta, **la perderá junto con todo su avance**.

> 📷 **[Apoyo visual pendiente — Figura 5.7-D]** Panel *Información de la cita* con el aviso del servicio gratuito y el total a pagar.

---

**C. Personal: consultar el avance de un cliente**

El recepcionista y el gerente o asistente siguen el mismo procedimiento. El avance es del cliente y vale para **cualquier sucursal**.

1. En el menú de navegación, presione **Clientes**. En teléfonos y tabletas, abra primero el menú ☰.
2. En **Buscar cliente**, escriba el nombre, teléfono, correo o género. El listado muestra **10 clientes por página**.
3. Verifique que sea la persona correcta; apóyese en el correo o el teléfono.
4. Revise la columna **Servicios**:

   | Lo que muestra la columna | Qué significa |
   |---|---|
   | Un conteo menor a la meta, por ejemplo **4/6**, con su barra de progreso | Al cliente le faltan citas completadas para obtener la recompensa. |
   | La etiqueta **Próxima cita con servicio gratis** | La siguiente cita que se agende para el cliente incluirá la recompensa. |
   | La etiqueta **Recompensa agendada** | El cliente ya tiene una cita pendiente con el servicio gratis. Las demás que se agenden mientras tanto serán normales. |

   El conteo puede ser mayor que la meta (por ejemplo, **8/6**): las citas adicionales se conservan después de usar la recompensa. En clientes que ya alcanzaron la meta, las etiquetas pueden tardar un momento en aparecer.

5. Para ver cambios recientes, **actualice la página**.

Si necesita ubicar la cita con recompensa que el cliente tiene pendiente, presione **Citas** en el menú, busque por su nombre o correo y localice la que tiene una **estrella** (ver [5.2.3](#523-consultar-y-filtrar-citas)). El recepcionista solo ve las citas de su sucursal y el gerente o asistente, las de las sucursales a su cargo, por lo que la cita puede estar en una sucursal que no le corresponde.

> 📷 **[Apoyo visual pendiente — Figura 5.7-E]** Listado *Clientes* con la columna *Servicios* y ejemplos de avance incompleto, *Próxima cita con servicio gratis* y *Recompensa agendada* (con datos ficticios).

---

**D. Personal: agendar una cita con recompensa**

Aplica tanto a una cita con fecha como a un servicio sin cita.

1. Abra **Agendar Cita** y capture la cita como se describe en [5.2.2](#522-agendar-una-cita-personal) o, si el cliente está en la barbería sin haber agendado, en [5.2.7](#527-registrar-un-servicio-sin-cita).
2. En la sección **Cliente**, elija **Cliente registrado** y seleccione a la persona correcta. Con la opción **Visitante** no se aplica ninguna recompensa.
3. Antes de confirmar, compruebe en el panel **Información de la cita** el aviso **«Esta cita incluye un servicio gratis»** y el **Total a pagar**, e infórmeselos al cliente.
4. Presione **Agendar Cita** o, en un servicio sin cita, **Registrar servicio**.
5. En la ventana de confirmación (**Cita agendada** o **Servicio sin cita registrado**), verifique la etiqueta **Incluye un servicio gratis**, el servicio gratuito y el total a pagar.
6. Al cobrar en la barbería, considere el **Total a pagar** que muestre el detalle de la cita en ese momento, ya que cambia si se modifican los servicios.

> **Importante:** la recompensa se aplica a la **primera cita que se agende**, sin importar quién la capture ni para qué fecha sea. Antes de agendar, confirme los datos con el cliente. Si la cita quedó mal capturada, edítela (ver [5.2.4](#524-editar-o-reprogramar-una-cita)) o, si no es posible, cancélela y agende otra: al cancelar, el cliente conserva la recompensa.

> 📷 **[Apoyo visual pendiente — Figura 5.7-F]** Ventana de confirmación del personal con la etiqueta *Incluye un servicio gratis* y el total a pagar.

---

**E. Identificar y dar seguimiento a una cita con recompensa**

*Aplica a todos los perfiles.*

1. Abra el listado de citas: **Mis Citas** (cliente) o **Citas** (personal). La cita con recompensa tiene una **estrella** junto a sus servicios.
2. Presione su fila para abrir el detalle. Verá la etiqueta **Incluye un servicio gratis**, el servicio gratuito marcado como **Gratis** y el **Total a pagar**.
3. Según lo que necesite hacer:

| Situación | Qué ocurre con la recompensa | Procedimiento |
|---|---|---|
| **Reprogramar** la cita o cambiar el barbero | Se mantiene en la misma cita. | [5.2.4](#524-editar-o-reprogramar-una-cita) |
| **Cambiar los servicios** | Se mantiene; el servicio gratuito pasa a ser el más barato de la nueva selección. Revise el total a pagar antes de guardar. | [5.2.4](#524-editar-o-reprogramar-una-cita) |
| **Cancelar** la cita | El cliente la conserva y se aplica a la siguiente cita que se agende. | [5.2.5](#525-cancelar-una-cita) |
| **Asistir** a la cita | Se usa al quedar **Completada** y se restan 6 al conteo. | [5.2.6](#526-registrar-la-llegada-del-cliente-check-in) |
| El cliente **no se presenta** | La cita pasa a **Ausencia**; se pierde la recompensa y el conteo vuelve a cero. | [5.2.8](#528-seguimiento-de-estados) |

La recompensa **no se puede pasar a otra cita que ya esté agendada**. Si el cliente la cancela, las citas que ya tenía agendadas siguen siendo normales; la recompensa se aplicará a la siguiente que se agende.

> 📷 **[Apoyo visual pendiente — Figura 5.7-G]** Listado de citas con la estrella y detalle de la cita con la etiqueta *Incluye un servicio gratis*.

---

**Errores frecuentes y cómo resolverlos**

*Al consultar el avance (cliente).*

| Situación o mensaje | Causa probable | Qué hacer |
|---|---|---|
| *No se pudo cargar tu progreso de lealtad. Intenta de nuevo.* | No se pudo completar la consulta. | Presione **Reintentar**. Si persiste, intente más tarde. |
| *No se pudo conectar con el servidor. Revisa tu conexión e intenta de nuevo.* | No hubo conexión con el servidor. | Revise su conexión y presione **Reintentar**. |
| El conteo no aumentó después de una cita. | La cita todavía no aparece como **Completada**, terminó como **Cancelada** o **Ausencia**, o se registró como cita de visitante o en otra cuenta. | Revise el estado de la cita en **Mis Citas** y vuelva a abrir **Mi Perfil**. Si la cita aparece como *Completada* en su cuenta y no tenía recompensa, repórtelo a soporte. |
| El conteo disminuyó o volvió a cero. | Se completó una cita con recompensa (se restan 6) o no se presentó a una (el conteo vuelve a cero). | Revise sus **Citas pasadas** y consulte las reglas en [4.7](#47-programa-de-fidelidad). |
| Tiene 6 o más citas y no aparece **Recompensa disponible**. | Ya tiene una cita con recompensa pendiente. | Presione **Ver mis citas** y revise **Próximas citas**. |

*Al consultar el avance (personal).*

| Situación o mensaje | Causa probable | Qué hacer |
|---|---|---|
| *No se pudieron cargar los clientes. Intenta de nuevo.* u otro mensaje al cargar el listado. | Falla de conexión o del servidor. | Revise su conexión y presione **Reintentar**. |
| *No se encontraron clientes con esa búsqueda.* | Ningún cliente coincide con lo escrito. | Revise la ortografía o busque por correo. Si la persona no tiene cuenta, no participa en el programa. |
| La columna **Servicios** muestra solo un número, sin la meta ni la barra. | El avance aún se está consultando o no se pudo obtener. | Espere un momento. Si no cambia, actualice la página. |

*Al agendar.*

| Situación o mensaje | Causa probable | Qué hacer |
|---|---|---|
| Esperaba la recompensa y el panel no muestra el servicio gratuito. | No se ha seleccionado un cliente registrado; el cliente no ha alcanzado la meta o ya tiene una cita con recompensa pendiente; o no se pudo consultar su avance. | **Antes de confirmar**, revise el avance (procedimiento A o C). Si indica una recompensa disponible, recargue la página y capture de nuevo la cita. |
| *Tu estado de lealtad cambió antes de confirmar, por lo que esta cita se registró sin servicio gratis.* (personal: *El estado de lealtad del cliente cambió…*) | La recompensa que mostraba el resumen ya no correspondía al crear la cita. | La cita **sí quedó registrada**, sin descuento. No la agende de nuevo; revise las citas pendientes para ubicar cuál tiene la recompensa. |

Los demás mensajes al agendar se describen en [5.2.1](#521-agendar-una-cita-cliente), [5.2.2](#522-agendar-una-cita-personal) y [5.2.7](#527-registrar-un-servicio-sin-cita). Si aparece **Tu sesión expiró** o el sistema lo envía a la pantalla de inicio de sesión, ingrese de nuevo (ver [3.4](#34-expiración-de-la-sesión)).

Si el problema persiste, consulte la sección [7. Soporte técnico](#7-soporte-técnico). Si va a reportarlo, indique la fecha y hora de las citas afectadas y el avance que muestra la pantalla.

**Recomendaciones de uso**

*Para el cliente:*

- **Agende siempre desde su cuenta** o pida al personal que la use al agendar: las citas de visitante no cuentan.
- **Revise su avance antes de agendar** si tiene varias citas por programar: la recompensa se aplica a la primera que agende cuando corresponde, no a la de fecha más próxima.
- Si quiere que la recompensa cubra un servicio de mayor precio, recuerde que se descuenta **el más barato de la cita**; si agenda un solo servicio, ese será el gratuito.
- Si no va a asistir a una cita con recompensa, **cancélela a tiempo**.

*Para el personal:*

- **Busque la cuenta del cliente antes de registrarlo como visitante**, para que no pierda el avance de esa cita.
- Antes de **Marcar inasistencia** en una cita con recompensa, confirme que el cliente no se presentará: la acción no se puede deshacer.
- Si cambia los servicios de una cita con recompensa, **informe al cliente el nuevo total a pagar**.

---

### 5.8 Generación de reportes administrativos

**Perfil:** Gerente/Asistente. Para conocer qué barberos incluye el reporte y cómo se calculan sus cifras, consulte el apartado [4.8](#48-generación-de-reportes-administrativos).

El reporte muestra el **desempeño de los barberos** de una sucursal en un periodo: sus citas y servicios agendados, cuántos se finalizaron y qué pasó con el resto.

> **Importante:** el reporte **solo se consulta en pantalla**. No tiene opción para descargarlo o exportarlo y no se guarda: si sale de la página, deberá generarlo de nuevo.

**Antes de comenzar:**

- Inicie sesión con su cuenta de gerencia o asistencia (ver [3.3](#33-proceso-de-inicio-de-sesión)).
- La sucursal que desea evaluar debe estar **a su cargo**. Puede estar activa o inactiva.
- Defina el **periodo** que quiere evaluar. Para obtener el reporte, los barberos evaluados deben tener al menos **un servicio finalizado** en esas fechas.
- Cada reporte evalúa **una sola sucursal**. Para revisar varias, genere un reporte por cada una.

---

**A. Generar el reporte de todos los barberos de una sucursal**

1. En el menú de navegación, presione **Reportes**. En teléfonos y tabletas, abra primero el menú ☰. Si aún no ha generado ninguno, la página muestra **Aún no has generado un reporte.**
2. En **Sucursal a evaluar**, elija la sucursal. Las inactivas se señalan con **(inactiva)**. Si tiene una sola a su cargo, ya aparece seleccionada.
3. Revise la **Fecha de inicio** y la **Fecha de fin**. La página propone desde el primer día del mes en curso hasta hoy. Para cambiarlas, use una de estas opciones:
   - escriba la fecha como **dd/mm/aaaa** (puede teclear solo los números; las diagonales se agregan solas), o
   - presione el ícono de **calendario** del campo y elija el día.
4. Deje vacíos **Nombre(s) del barbero** y **Apellido(s) del barbero**. Ambos muestran la palabra **Todos** mientras no tengan texto.
5. Presione **Generar reporte**. Mientras se genera, el botón muestra **Generando...**
6. Compruebe que arriba de los resultados aparezcan la **sucursal** y el **periodo** que quería evaluar.

> 📷 **[Apoyo visual pendiente — Figura 5.8-A]** Página *Reportes* con el formulario completo y el botón *Generar reporte*.

---

**B. Generar el reporte de un barbero específico**

1. En la página **Reportes**, elija la sucursal y las fechas como se describe en el procedimiento A.
2. Escriba el dato del barbero en **Nombre(s) del barbero**, en **Apellido(s) del barbero** o en ambos. No necesita escribir el nombre completo ni respetar mayúsculas o acentos, pero lo escrito debe coincidir con el **inicio de una palabra**: *carl* encuentra a *Juan Carlos*, pero *arlos* no.
3. Presione **Generar reporte**.
4. En el detalle por barbero, al final de la página, verifique que aparezca la persona que buscaba.
5. Si el reporte incluye a otros barberos porque también coinciden, agregue más datos (por ejemplo, el apellido) y presione de nuevo **Generar reporte**.

> **Nota:** en este caso, el resumen y los totales corresponden **solo a los barberos incluidos** en el reporte, no a toda la sucursal.

---

**C. Revisar el resumen**

Debajo de la sucursal y el periodo se muestran cuatro indicadores:

1. **Servicios finalizados:** cuántos servicios se completaron y, debajo, de cuántos agendados.
2. **Porcentaje de servicios finalizados:** la proporción de los servicios agendados que se completaron, con una barra de avance.
3. **Citas finalizadas:** cuántas citas se completaron y de cuántas agendadas. Una cita puede incluir varios servicios, por lo que esta cifra se cuenta por separado.
4. **Barberos evaluados:** cuántos barberos incluye el reporte.

> 📷 **[Apoyo visual pendiente — Figura 5.8-B]** Encabezado del reporte con la sucursal, el periodo y los cuatro indicadores (con datos ficticios).

---

**D. Consultar qué pasó con los servicios agendados**

1. Ubique el apartado **¿Qué pasó con los servicios agendados?**, debajo del resumen. Al generar un reporte se muestra la vista **Gráfica**.
2. Revise la gráfica circular: al centro aparece el total de servicios **agendados** y, junto a ella, la cantidad y el porcentaje de cada resultado: **Finalizados**, **Pendientes**, **Cancelados** e **Inasistencias**.
3. Para resaltar un resultado, señale con el cursor su segmento o su renglón en la lista. El centro de la gráfica muestra su cantidad y porcentaje. Los resultados en cero se ven atenuados en la lista y no se dibujan en la gráfica.
4. Para ver a un solo barbero, elíjalo en la lista que dice **Todos los barberos**. Para volver al total, seleccione otra vez **Todos los barberos**. Esta lista aparece cuando más de un barbero tiene servicios agendados.
5. Para comparar a todos los barberos en cifras, presione **Tabla**. Verá un renglón por barbero con sus servicios por resultado y sus servicios **Agendados**, además del renglón **Total**.
6. Presione **Gráfica** para regresar a la vista anterior.

> **Nota:** elegir un barbero en la gráfica **solo cambia la gráfica**; el resumen y el detalle por barbero siguen mostrando el reporte completo.

> 📷 **[Apoyo visual pendiente — Figura 5.8-C]** Vista *Gráfica* con la lista de barberos y los cuatro resultados.
>
> 📷 **[Apoyo visual pendiente — Figura 5.8-D]** Vista *Tabla* con los servicios por resultado y el renglón *Total* (con datos ficticios).

---

**E. Revisar el detalle por barbero**

1. Desplácese a la última tabla de la página. Los barberos aparecen **ordenados por nombre**.
2. Revise de cada uno su **nombre**, **correo electrónico**, **sucursal asignada**, **citas finalizadas**, **servicios finalizados** y **% finalizados**.
3. Tome en cuenta estas indicaciones:

   | Lo que muestra la tabla | Qué significa |
   |---|---|
   | La etiqueta **Inactivo** bajo el nombre | El barbero fue dado de baja y tuvo citas en el periodo. |
   | Una **sucursal asignada** distinta de la evaluada | El barbero fue reasignado. Sus cifras corresponden únicamente a las citas de la sucursal evaluada. |
   | **—** en **% finalizados** | El barbero no tuvo servicios agendados en el periodo; no equivale a 0 %. |

4. Se muestran **10 barberos por página**. Para ver los demás, use los números o las flechas que están debajo de la tabla.

La tabla es solo de consulta: no permite editar ni eliminar barberos.

> 📷 **[Apoyo visual pendiente — Figura 5.8-E]** Tabla con el detalle por barbero y la paginación (con datos ficticios).

---

**F. Generar otro reporte**

1. Cambie en el formulario la sucursal, las fechas o los datos del barbero. Los resultados en pantalla **siguen siendo los del reporte anterior** hasta el siguiente paso.
2. Presione **Generar reporte**.
3. Verifique la sucursal y el periodo del nuevo resultado. El reporte anterior se reemplaza; también se retira si el nuevo no puede generarse.

Si necesita conservar o comparar cifras, regístrelas antes de generar otro reporte o de salir de la página.

---

**Errores frecuentes y cómo resolverlos**

*Al abrir la página.*

| Situación o mensaje | Causa probable | Qué hacer |
|---|---|---|
| *No se pudieron cargar las sucursales. Intenta de nuevo.* | No se pudo completar la consulta, por la conexión o el servidor. | Revise su conexión y presione **Reintentar**. |
| *No tienes sucursales a tu cargo para generar reportes.* | Su cuenta no tiene sucursales asignadas. | Verifique la asignación de sucursales con el administrador del sistema. |
| La lista de sucursales y el botón **Generar reporte** no se pueden usar. | Las sucursales se están cargando, no pudieron cargarse o no tiene ninguna a su cargo. | Espere a que termine la carga y, si aparece uno de los mensajes anteriores, siga sus indicaciones. |

*Al completar el formulario.*

| Situación o mensaje | Causa probable | Qué hacer |
|---|---|---|
| *Selecciona la sucursal a evaluar.* | No eligió una sucursal. | Selecciónela y presione **Generar reporte**. |
| *La fecha de inicio es obligatoria.* o *La fecha de fin es obligatoria.* | Dejó una fecha vacía. | Complete ambas fechas. |
| *Fecha no válida (dd/mm/aaaa).* | La fecha está incompleta, tiene otro formato o no existe (por ejemplo, 31/02). | Corríjala o elíjala en el calendario. |
| *El rango de fechas proporcionado no es válido.* | La fecha de fin es anterior a la de inicio. | Corrija el periodo. Para evaluar un solo día, use la misma fecha en ambos campos. |

*Al generar el reporte.*

| Situación o mensaje | Causa probable | Qué hacer |
|---|---|---|
| *No hay datos suficientes para generar el reporte en el rango de fechas indicado.* | Los barberos evaluados no tienen servicios finalizados en el periodo. Puede ocurrir aunque tengan citas agendadas. | Revise la sucursal y las fechas, o amplíe el periodo. Si buscó a un barbero, compruebe también que sea la persona correcta. |
| *No se encontraron barberos con los datos proporcionados en esta sucursal.* | Ningún barbero coincide con el nombre o los apellidos escritos. | Revise la ortografía, use solo uno de los dos campos o déjelos vacíos. Compruebe que haya elegido la sucursal correcta. |
| *No cuenta con permisos para generar reportes de esta sucursal.* | La sucursal no está a su cargo. | Recargue la página para actualizar la lista. Si considera que debería tenerla asignada, verifíquelo con el administrador del sistema. |
| *No se pudo conectar con el servidor. Intenta de nuevo.* | No hubo conexión con el servidor. | Revise su conexión y presione **Generar reporte** otra vez. |
| *No se pudo generar el reporte. Intenta de nuevo.* | El sistema no pudo completar la solicitud. | Intente de nuevo en unos minutos. |

*Al revisar los resultados.*

| Situación | Causa probable | Qué hacer |
|---|---|---|
| Un barbero no aparece en el reporte. | Está dado de baja o fue reasignado y no tuvo citas de la sucursal en el periodo, ahora pertenece a una sucursal que no está a su cargo, o no coincide con el nombre buscado. | Revise las fechas, deje vacíos los campos de nombre y consulte las reglas en [4.8](#48-generación-de-reportes-administrativos). |
| No aparece la lista para elegir un barbero en la gráfica. | Está en la vista **Tabla** o menos de dos barberos tienen servicios agendados. | Presione **Gráfica**. Para revisar a todos los evaluados, use la vista **Tabla**. |
| Un barbero está en la tabla, pero no en la lista de la gráfica. | No tuvo servicios agendados en el periodo. | No es un error. |
| Las cifras difieren de un reporte anterior del mismo periodo. | Las citas cambiaron entre una consulta y otra (por ejemplo, se completaron o cancelaron citas pendientes), o cambió la asignación de algún barbero. | Compare las fechas en que generó cada reporte y revise las citas del periodo (ver [5.2.3](#523-consultar-y-filtrar-citas)). |

Si aparece **Tu sesión expiró** o el sistema lo envía a la pantalla de inicio de sesión, ingrese de nuevo (ver [3.4](#34-expiración-de-la-sesión)) y genere otra vez el reporte.

Si el problema persiste, consulte la sección [7. Soporte técnico](#7-soporte-técnico). Si va a reportarlo, indique la sucursal, el periodo, los datos de búsqueda y el mensaje que aparece.

**Recomendaciones de uso**

- **Evalúe periodos concluidos:** las citas pendientes cuentan como agendadas y reducen el porcentaje.
- **Use periodos de igual duración** para comparar resultados entre meses o entre sucursales.
- **Revise la gráfica antes de sacar conclusiones** sobre un porcentaje bajo: puede deberse a cancelaciones, inasistencias o citas pendientes.
- **Considere la cantidad de servicios** además del porcentaje al comparar barberos.
- Al **registrar cifras** fuera de la plataforma, anote la sucursal, el periodo y la fecha en que generó el reporte, y comparta esa información solo con quienes deban conocerla.

---

## 6. Administración de catálogos

<!--
Plantilla de cada catálogo (6.2 a 6.10):
  - Para qué sirve
  - Quién accede
  - Campos y reglas
  - Procedimientos (consultar, crear, editar, eliminar), con capturas de pantalla
  - Errores frecuentes y cómo resolverlos
  - Recomendaciones de uso
-->

### 6.1 Conceptos generales

**Disponible para:** Gerente/Asistente · Recepcionista (según el catálogo). El cliente no tiene acceso a los catálogos.

Un **catálogo** es una lista de información base que la barbería registra y mantiene para que el sistema funcione: las sucursales, el personal, los servicios que se ofrecen o los insumos, por ejemplo. En cada catálogo se pueden realizar las cuatro operaciones básicas, según los permisos de cada perfil: **crear** (dar de alta), **consultar**, **actualizar** (editar) y **eliminar** o dar de baja. A estas operaciones también se les conoce como **CRUD**.

Este apartado explica las reglas e instrucciones **comunes a todos los catálogos**. Los apartados 6.2 a 6.10 describen los campos, procedimientos y casos particulares de cada uno.

**Catálogos, ubicación y permisos**

| Catálogo (apartado) | Gerente / Asistente: ruta en el menú | Recepcionista: ruta en el menú |
|---|---|---|
| Sucursales ([6.2](#62-sucursales)) | **Gestión › Sucursales**. Administra. | Sin pantalla; solo ve el dato en las citas. |
| Turnos ([6.3](#63-turnos)) | **Gestión › Turnos**. Administra. | Sin acceso. |
| Categorías de servicios ([6.4](#64-categorías-de-servicios)) | **Gestión › Categorías de servicios**. Administra. | **Servicios › Categorías de servicios**. Solo consulta. |
| Servicios ([6.5](#65-servicios)) | **Gestión › Servicios ofrecidos**. Administra. | **Servicios › Servicios ofrecidos**. Solo consulta. |
| Personal: barberos y recepcionistas ([6.6](#66-personal)) | **Personal**. Administra. | Sin acceso. |
| Clientes ([6.7](#67-clientes)) | **Clientes**. Administra. | **Clientes**. Administra. |
| Categorías de insumos ([6.8](#68-categorías-de-insumos)) | **Inventario › Categorías de suministros**. Administra. | **Inventario › Categorías de suministros**. Administra. |
| Insumos ([6.9](#69-insumos)) | **Inventario › Suministros**. Administra. | **Inventario › Suministros**. Administra. |
| Estilos y cortes ([6.10](#610-estilos-y-cortes)) | **Gestión › Estilos de corte**. Administra. | Sin acceso. |

En esta tabla, *Administra* significa que el perfil puede crear, consultar, editar y eliminar o dar de baja registros.

> **Nota:** en las pantallas de la plataforma, los *insumos* aparecen con el nombre de **suministros**. Ambos términos se refieren a lo mismo.

> 📷 **[Apoyo visual pendiente — Figura 6.1-A]** Menú *Gestión* del gerente con sus cinco accesos: *Sucursales*, *Turnos*, *Servicios ofrecidos*, *Categorías de servicios* y *Estilos de corte*.
>
> 📷 **[Apoyo visual pendiente — Figura 6.1-B]** Menús *Inventario* y *Servicios* del recepcionista.

**A quién afectan los cambios**

Antes de modificar un catálogo, tenga presente si la información es **compartida** por toda la barbería o pertenece a una **sucursal**.

| Catálogo | Alcance |
|---|---|
| Categorías de servicios, servicios, turnos, categorías de insumos y estilos de corte | **Compartidos por todas las sucursales.** Un cambio afecta a toda la barbería, aunque lo realice una persona que solo atiende una sucursal. |
| Clientes | **Compartido.** El personal consulta y administra a todos los clientes registrados, sin importar en qué sucursal se atiendan. |
| Sucursales | El gerente o asistente ve y administra **las sucursales a su cargo**. Una sucursal nueva queda asignada a quien la registra. |
| Personal (barberos y recepcionistas) | El gerente o asistente administra al personal de **las sucursales a su cargo**. |
| Insumos | **Por sucursal.** El recepcionista administra los de su sucursal; el gerente o asistente, los de las sucursales a su cargo. |

> **Importante:** en *Suministros*, las listas **Sucursal** del filtro y del formulario pueden mostrar sucursales que no le corresponden. Aunque aparezcan, el sistema no permite guardar insumos en ellas.

**Orden recomendado de configuración inicial**

Algunos registros dependen de otros: por ejemplo, no puede registrar un servicio si todavía no existe su categoría. Al poner en marcha el sistema o abrir una sucursal, siga este orden. Los catálogos compartidos que ya tengan registros no necesitan capturarse de nuevo.

| Paso | Registre | Requisito previo | Para qué se necesita |
|---|---|---|---|
| 1 | Sucursales | — | Asignar personal e insumos y recibir citas. |
| 2 | Turnos | — | Asignar el horario de trabajo del personal. |
| 3 | Categorías de servicios | — | Clasificar los servicios. |
| 4 | Servicios | Una categoría de servicios activa. | Ofrecerlos al agendar citas. |
| 5 | Barberos y recepcionistas | Una sucursal activa y un turno. | Ofrecer horarios de atención (barberos) y operar la sucursal (recepcionistas). |
| 6 | Categorías de insumos | — | Clasificar los insumos. |
| 7 | Insumos | Una sucursal y una categoría de insumos. | Llevar el registro de los insumos de cada sucursal. |

- Para que una sucursal **pueda recibir citas**, debe estar activa, tener al menos un barbero activo con turno asignado y debe existir al menos un servicio activo.
- Los **estilos de corte** no dependen de otros catálogos; se necesitan para las recomendaciones de corte (ver [4.6](#46-recomendación-personalizada-de-cortes)).
- Los **clientes** pueden registrarse en cualquier momento, ya sea por su cuenta (ver [3.2](#32-registro-de-un-cliente-nuevo)) o por el personal.

**Cómo está organizada una pantalla de catálogo**

Las pantallas de catálogo comparten la misma estructura. Cuando aprende a usar una, puede usar las demás.

| Elemento | Función |
|---|---|
| **Título y subtítulo** | Indican el catálogo en el que se encuentra. |
| **Enlace «Volver a…»** | Regresa al menú de *Gestión*, *Inventario* o *Servicios*. No aparece en *Personal* ni en *Clientes*, que se abren directamente desde el menú principal. |
| **Botón para crear** | Está arriba a la derecha, con el signo **+** y un nombre según el catálogo, por ejemplo **Nueva Sucursal**, **Nuevo Servicio** o **Nuevo Cliente**. |
| **Botones de filtro** | Limitan la lista según un criterio. Solo existen en algunos catálogos. |
| **Barra de búsqueda** | Localiza registros por texto. El mensaje dentro de la barra indica por qué datos puede buscar. |
| **Tabla de registros** | Muestra un registro por fila, con sus datos principales. |
| **Columna Acciones** | Contiene el icono de **lápiz** (editar) y el de **bote de basura** (eliminar o dar de baja). |
| **Paginación** | Al pie de la tabla. Muestra cuántos registros se están viendo y permite cambiar de página. |

> 📷 **[Apoyo visual pendiente — Figura 6.1-C]** Pantalla de catálogo (por ejemplo, *Servicios ofrecidos*) con cada elemento de la tabla anterior señalado.

**Consultar, buscar y filtrar**

1. Abra el catálogo desde el menú de navegación, siguiendo la ruta indicada en la tabla *Catálogos, ubicación y permisos*. En teléfonos y tabletas, abra primero el menú ☰.
2. Espere a que cargue la tabla. Se muestran **10 registros por página**; use las flechas o los números de página para recorrerla.
3. Para buscar, escriba en la **barra de búsqueda**. La lista se actualiza mientras escribe. Puede escribir solo una parte del dato, y no importan las mayúsculas ni los acentos: *jose* también encuentra *José*.
4. Si el catálogo tiene filtros, presione el botón del filtro y elija una opción. El filtro se aplica de inmediato y el botón muestra un **punto** mientras esté activo. La búsqueda y los filtros se combinan.
5. Para volver a ver todo, borre el texto de búsqueda y regrese cada filtro a su opción inicial (**Todos** o **Todas**).

| Pantalla | Filtros disponibles |
|---|---|
| Sucursales, Categorías de servicios y Estilos de corte | **Estado** (*Todos*, *Activos*, *Inactivos*). |
| Servicios ofrecidos | **Categoría** y **Estado**. |
| Personal | **Rol** (*Todos*, *Barberos*, *Recepcionistas*) y **Estado** (*Activos* o *Inactivos*). Al entrar muestra solo al personal **activo**. |
| Suministros | **Sucursal** y **Categoría**. |
| Turnos, Clientes y Categorías de suministros | Solo búsqueda, sin filtros. |

> **Nota:** la columna **ID** (#1, #2, #3…) indica la **posición del registro en la lista**, no un número fijo. Puede cambiar al buscar, filtrar, crear o eliminar. Para referirse a un registro, use su nombre u otro dato propio, como el correo.

**Crear un registro**

1. Abra el catálogo y presione el botón para crear.
2. Complete el formulario que se abre en una ventana. Los campos marcados con asterisco (`*`) son **obligatorios**.
3. Presione el botón para guardar, en la parte inferior de la ventana (su nombre cambia según la pantalla, por ejemplo **Guardar Sucursal**). Espere a que termine sin presionarlo de nuevo.
4. Si los datos son correctos, la ventana se cierra y aparece durante unos segundos un **aviso de confirmación** en la esquina superior derecha. El registro nuevo se muestra al **principio de la lista**. Si no lo ve, puede que la búsqueda o un filtro lo estén ocultando.
5. Si hay un error, la ventana permanece abierta con lo que capturó. El mensaje aparece **debajo del campo** que debe corregir o **arriba de los botones**, en rojo. Corrija el dato y vuelva a guardar.

**Editar un registro**

1. Localice el registro con la búsqueda o los filtros.
2. En la columna **Acciones**, presione el icono de **lápiz**.
3. El formulario se abre con los datos actuales. Modifique solo lo necesario.
4. Presione el botón para guardar los cambios (por ejemplo, **Actualizar Sucursal**).
5. Verifique el aviso de confirmación y los datos en la tabla. Si el registro dejó de cumplir con el filtro activo (por ejemplo, lo cambió a *Inactivo* mientras veía solo los activos), dejará de mostrarse.

> ⚠️ **Los cambios sin guardar se pierden sin pedir confirmación** si presiona **Cancelar** o la **X**, si oprime la tecla **Esc** o si **hace clic fuera de la ventana**. Si eso ocurre, abra de nuevo el formulario y capture los datos.

> 📷 **[Apoyo visual pendiente — Figura 6.1-D]** Formulario de alta con campos obligatorios, un mensaje de validación debajo de un campo y los botones de la parte inferior.

**Reglas de captura comunes**

- **No se permiten duplicados.** En general, no distinguen entre mayúsculas y minúsculas:

  | Dato | No puede repetirse |
  |---|---|
  | Nombre de sucursal, turno, categoría de servicios, servicio o categoría de insumos | Dentro de su propio catálogo. |
  | Nombre de estilo de corte | Dentro del catálogo; tampoco cuentan como diferencia los acentos ni los signos. |
  | Nombre y SKU de un insumo | Dentro de la misma sucursal. Distintas sucursales sí pueden repetirlos. En el SKU, las mayúsculas y minúsculas sí se distinguen. |
  | Horario de un turno | No puede haber dos turnos con la misma hora de inicio y de fin. |
  | Correo electrónico y teléfono | No pueden pertenecer a otra persona registrada del mismo tipo. Además, clientes y recepcionistas son cuentas de usuario y no pueden compartirlos entre sí. En el correo **sí** se distinguen mayúsculas y minúsculas; captúrelo en minúsculas. |

- **Los registros inactivos siguen ocupando su nombre o correo.** Si el sistema indica que un dato ya existe y no lo ve en la lista, búsquelo entre los **inactivos** y reactívelo en lugar de crearlo de nuevo.
- Las listas desplegables de un formulario no siempre incluyen registros inactivos. Por ejemplo, al registrar un servicio solo se ofrecen **categorías activas**, y al registrar personal, solo **sucursales activas**.
- Los límites de longitud y formato de cada campo se indican en el apartado de cada catálogo.

**Eliminar, dar de baja y reactivar**

El icono de **bote de basura** no funciona igual en todos los catálogos. Según el caso, el resultado es uno de estos:

- **Desactivación o baja:** el registro **se conserva** como *Inactivo*, junto con su historial, y puede **reactivarse**. Mientras está inactivo, deja de estar disponible para operaciones nuevas.
- **Eliminación definitiva:** el registro **se borra** y la acción **no se puede deshacer**.

| Catálogo | Qué ocurre al usar el bote de basura | Condiciones y efectos | Cómo reactivar |
|---|---|---|---|
| Sucursales | Desactivación. | Deja de estar disponible para agendar. No cancela las citas ya agendadas ni da de baja a su personal; revise ambos antes de desactivarla. | **Editar** y cambiar *Estado* a **Activo**. |
| Turnos | **Eliminación definitiva.** | No se permite si es el único turno o si tiene barberos o recepcionistas asignados, **incluso dados de baja**. | No es posible; registre el turno de nuevo. |
| Categorías de servicios | Desactivación. | **También desactiva todos sus servicios.** Ocurre lo mismo si cambia su estado a *Inactivo* al editarla. | **Editar** la categoría y cambiar *Estado* a **Activo**. Después reactive **cada servicio** por separado. |
| Servicios | Desactivación. | Deja de ofrecerse al agendar. Las citas ya agendadas lo conservan, con la duración y el precio que tenían. | **Editar** y cambiar *Estado* a **Activo**. |
| Barberos | Baja. | No se permite si tiene citas **Agendadas, Reagendadas o Iniciadas**; antes cancélelas, reasígnelas a otro barbero o espere a que concluyan. | Desde **Nuevo Personal**, con el rol *Barbero* y su correo (ver [6.6](#66-personal)). |
| Recepcionistas | Baja. | Se administra en la misma pantalla *Personal*. | Desde **Nuevo Personal**, con el rol *Recepcionista* y su correo; se pide una contraseña nueva. |
| Clientes | **Eliminación definitiva** de la cuenta. | No se permite si tiene citas pendientes o en curso en cualquier sucursal. Se eliminan sus datos de acceso y su avance de fidelidad. | No es posible. |
| Categorías de insumos | **Eliminación definitiva.** | No se permite si tiene insumos asignados, de cualquier sucursal. | No es posible; registre la categoría de nuevo. |
| Insumos | **Eliminación definitiva.** | También se eliminan sus existencias y movimientos registrados. | No es posible. |
| Estilos de corte | Desactivación. | Deja de usarse en las recomendaciones. | **Editar** y cambiar *Estado* a **Activo**. |

**Procedimiento**

1. Localice el registro. Verifique su nombre y, si aplica, su sucursal o correo.
2. En la columna **Acciones**, presione el icono de **bote de basura**.
3. Lea la ventana de confirmación: identifica el registro y describe la consecuencia.
4. Presione el botón rojo para confirmar (por ejemplo, **Sí, eliminar** o **Sí, dar de baja**), o **Cancelar** para no hacer cambios.
5. Compruebe el aviso de confirmación. En una desactivación, el registro cambia a **Inactivo** (o deja de verse, según el filtro); en una eliminación definitiva, desaparece de la tabla.

Los registros inactivos de *Sucursales*, *Categorías de servicios*, *Servicios ofrecidos* y *Estilos de corte* ya no muestran el bote de basura, pero sí el lápiz para reactivarlos. En *Personal*, quienes están dados de baja no muestran ninguna de las dos acciones.

> 📷 **[Apoyo visual pendiente — Figura 6.1-E]** Ventana de confirmación de una desactivación y ventana de confirmación de una eliminación definitiva.

**Modo consulta (recepcionista)**

En **Categorías de servicios** y **Servicios ofrecidos**, el recepcionista puede ver, buscar y filtrar los registros, incluidos los inactivos. La pantalla muestra un aviso de **Modo consulta** y no incluye el botón para crear ni la columna *Acciones*. Si detecta un dato incorrecto, repórtelo al gerente o asistente.

**Errores frecuentes y cómo resolverlos**

La siguiente tabla reúne las situaciones comunes a todos los catálogos. Los mensajes propios de cada uno se explican en su apartado.

| Situación o mensaje | Causa | Qué hacer |
|---|---|---|
| La tabla muestra un mensaje en rojo y el botón **Reintentar**. | No se pudo cargar la lista. | Verifique su conexión y presione **Reintentar**. |
| *No se pudo conectar con el servidor…* | Falta de conexión o el servidor no responde. | Revise su conexión e intente de nuevo. Antes de repetir un alta, actualice la página y compruebe que el registro no se haya creado. |
| El botón para crear aparece deshabilitado. | La pantalla todavía está cargando o la carga falló. | Espere un momento o presione **Reintentar**. |
| *No se encontraron … con esos criterios.* (o *con esa búsqueda*) | Ningún registro coincide con la búsqueda y los filtros. | Borre la búsqueda y restablezca los filtros. |
| *Aún no hay … registrados.* | El catálogo no tiene registros disponibles para usted. | Registre el primero, si su perfil lo permite. En catálogos por sucursal, confirme que tenga una sucursal asignada. |
| Mensaje de que un nombre, correo, teléfono o SKU **ya existe** o está registrado. | El dato lo usa otro registro, que puede estar inactivo. | Búsquelo, también entre los inactivos. Reactívelo o capture un dato distinto. |
| *No tienes permiso…* | La operación no corresponde a su perfil o a sus sucursales. | Verifique la sucursal seleccionada o solicite apoyo al gerente o asistente. |
| *… ya no existe. Actualiza la lista.* o *No encontramos…* | Otra persona cambió o eliminó el registro, o un dato relacionado. | Recargue la página y vuelva a intentarlo. |
| *No se pudo eliminar el turno.* | Es el único turno o tiene personal asignado, incluso dado de baja. | Revise las condiciones en la tabla de eliminación y en [6.3](#63-turnos). |
| *No se pudo eliminar al cliente.* | La causa más común es que tenga citas pendientes o en curso. | Revise sus citas (ver [5.2.3](#523-consultar-y-filtrar-citas)); cancélelas o espere a que concluyan. |
| No aparece el icono de lápiz o de bote de basura. | Está en modo consulta o el registro ya está inactivo. | Consulte las reglas de eliminación y de modo consulta de este apartado. |
| Aparece **Tu sesión expiró**. | La sesión dejó de ser válida. | Inicie sesión de nuevo (ver [3.4](#34-expiración-de-la-sesión)) y repita la operación. |

Si el problema persiste, consulte la sección [7. Soporte técnico](#7-soporte-técnico).

**Recomendaciones de uso**

- **Busque antes de crear** un registro, también entre los inactivos, para evitar duplicados.
- **Piense en el alcance del cambio:** en los catálogos compartidos, renombrar o desactivar un registro afecta a todas las sucursales.
- **Edite para corregir** un error de captura; no elimine el registro para volver a crearlo.
- **Revise las citas pendientes** antes de desactivar una sucursal o un servicio, porque el sistema no las cancela. Avise a los clientes si es necesario hacer cambios.
- **Confirme el registro** antes de una eliminación definitiva, ya que no hay forma de recuperarlo.
- **Recargue la página** si varias personas están haciendo cambios al mismo tiempo, para consultar la información más reciente.
- **Proteja los datos personales** de clientes y personal: consúltelos y compártalos solo cuando su trabajo lo requiera.

### 6.2 Sucursales

**Disponible para:** Gerente/Asistente (página dedicada de administración). El recepcionista no cuenta con esta página; solo ve la sucursal de forma informativa en los registros de citas.

Este apartado describe lo propio del catálogo de sucursales. El funcionamiento general de las pantallas (búsqueda, paginación, formularios y confirmaciones) se explica en el apartado [6.1](#61-conceptos-generales).

**Para qué sirve**

El catálogo de **Sucursales** es el directorio de los locales de la barbería. Cada sucursal registrada es la base para:

- **Agendar citas:** el cliente o el personal eligen primero la sucursal.
- **Asignar personal:** cada barbero y cada recepcionista trabaja en una sucursal.
- **Controlar insumos:** cada insumo pertenece a una sucursal.
- **Generar reportes:** los reportes de desempeño se consultan por sucursal (ver [4.8](#48-generación-de-reportes-administrativos)).

**Quién accede**

Solo el **gerente o asistente**, desde **Gestión › Sucursales**. En esa pantalla ve y administra **las sucursales a su cargo**.

- Cada sucursal tiene **un solo gerente**. Un gerente puede tener varias sucursales.
- Al registrar una sucursal, queda asignada automáticamente a **quien la registra**.
- La pantalla **no permite cambiar al gerente** de una sucursal. Si necesita hacerlo, consulte la sección [7. Soporte técnico](#7-soporte-técnico).

**Campos y reglas**

| Campo en el formulario | ¿Obligatorio? | Reglas | Ejemplo |
|---|---|---|---|
| **Nombre de la Sucursal** | Sí | Hasta 50 caracteres. No puede coincidir con el de otra sucursal, aunque esté inactiva o la administre otro gerente; no se distinguen mayúsculas de minúsculas. | Mr. Barber Centro |
| **Calle** | No | Hasta 50 caracteres. | Av. Revolución |
| **Número** | No | Hasta 4 caracteres: letras sin acento, dígitos, guion (`-`) o diagonal (`/`). No admite espacios. | 1250, 12A, 5-B, S/N |
| **Código Postal** | No | Exactamente 5 dígitos. | 82000 |
| **Teléfono** | No | Exactamente 10 dígitos. Puede separarlos con espacios o guiones. | 669 123 4567 |
| **Estado** | Sí | **Activo** o **Inactivo**. En una sucursal nueva aparece seleccionado **Activo**. | Activo |

En este catálogo no se configuran **días ni horarios de atención**. La barbería agenda citas de lunes a sábado, y los horarios disponibles de cada sucursal dependen de los turnos de sus barberos (ver [6.3](#63-turnos) y [6.6](#66-personal)).

> **Nota:** la sección de sucursales de la **página principal** del sitio **no se actualiza** con este catálogo. Registrar, editar o desactivar una sucursal aquí no cambia la información que se muestra en esa página.

**Consultar sucursales**

1. En el menú de navegación, presione **Gestión** y después **Sucursales**.
2. Revise la tabla. Las sucursales aparecen en **orden alfabético** por nombre.

   | Columna | Qué muestra |
   |---|---|
   | **ID** | Posición del registro en la lista (ver [6.1](#61-conceptos-generales)). |
   | **Sucursal** | Nombre de la sucursal. |
   | **Dirección** | Calle, número y código postal capturados. |
   | **Teléfono** | Teléfono de la sucursal. |
   | **Gerente** | Nombre del gerente a cargo. |
   | **Estado** | **Activo** o **Inactivo**. |
   | **Acciones** | Editar y, solo en las sucursales activas, eliminar. |

   Un guion largo (—) indica que no se capturó el dato.

3. Para localizar una sucursal, escriba en la barra de búsqueda el **nombre**, la **calle**, el **código postal**, el **teléfono** o el nombre del **gerente**. Escriba **un solo dato a la vez**: una búsqueda como *calle y número* juntos no encuentra resultados, y el número exterior no se puede buscar.
4. Para ver solo las sucursales activas o inactivas, presione **Estado** y elija **Activos** o **Inactivos**. Con **Todos** se muestran ambas.

> 📷 **[Apoyo visual pendiente — Figura 6.2-A]** Pantalla *Sucursales* con el botón de filtro *Estado*, el botón *Nueva Sucursal*, la barra de búsqueda y la tabla con una sucursal activa y otra inactiva.

**Registrar una sucursal**

1. En la pantalla *Sucursales*, presione **Nueva Sucursal**.
2. En la ventana **Registrar nueva sucursal**, capture el **Nombre de la Sucursal**.
3. Complete la **Calle**, el **Número**, el **Código Postal** y el **Teléfono**. Son opcionales, pero conviene capturarlos.
4. En **Estado**, deje **Activo** para que la sucursal esté disponible. Si todavía no abre, elija **Inactivo** y actívela cuando corresponda.
5. Presione **Guardar Sucursal**. Mientras se procesa, el botón muestra *Guardando...*
6. Compruebe el aviso **«Sucursal registrada correctamente.»** La sucursal aparece al principio de la lista; al volver a cargar la pantalla ocupa su lugar en el orden alfabético.

> 📷 **[Apoyo visual pendiente — Figura 6.2-B]** Ventana *Registrar nueva sucursal* con los campos completos.

**Qué hacer después de registrarla**

Una sucursal nueva todavía no puede ofrecer horarios. Para que reciba citas:

1. Confirme que su estado sea **Activo**.
2. Verifique que exista el **turno** que necesita (ver [6.3](#63-turnos)).
3. Registre o reasigne al menos un **barbero** a la sucursal y asígnele un turno (ver [6.6](#66-personal)).
4. Verifique que el catálogo tenga al menos un **servicio activo** (ver [6.5](#65-servicios)). Los servicios son compartidos, por lo que no es necesario registrarlos otra vez para cada sucursal.
5. Entre a **Agendar Cita**, elija la sucursal y un servicio, y compruebe que el calendario muestre días disponibles (sin completar la reserva).

Si lo requiere, registre también a sus recepcionistas ([6.6](#66-personal)) y sus insumos ([6.9](#69-insumos)).

**Editar una sucursal**

1. Localice la sucursal y presione el icono de **lápiz**.
2. En la ventana **Editar sucursal**, modifique los datos necesarios. Para quitar un dato opcional, deje su campo vacío.
3. Presione **Actualizar Sucursal**.
4. Compruebe el aviso **«Sucursal actualizada correctamente.»**

Al cambiar el **nombre**, la sucursal sigue siendo la misma: conserva sus citas, su personal y sus insumos.

**Desactivar una sucursal**

En este catálogo, **eliminar no borra la sucursal**: la deja **Inactiva** y conserva su información e historial. Úselo, por ejemplo, ante un cierre temporal o definitivo.

*Antes de desactivarla:*

1. En **Citas**, filtre por la sucursal y revise las citas pendientes (ver [5.2.3](#523-consultar-y-filtrar-citas)). Recuerde ajustar las fechas: sin ellas, el listado muestra de hoy a los próximos 30 días.
2. Decida si esas citas se atenderán, se cancelarán o se agendarán en otra sucursal. Para cambiar de sucursal una cita, hay que **cancelarla y programar una nueva**. Avise a los clientes, ya que el sistema no les notifica la desactivación.
3. En **Personal**, identifique a los barberos y recepcionistas de la sucursal y reasigne a quienes seguirán trabajando en otra (ver [6.6](#66-personal)).
4. En **Suministros**, identifique los insumos de la sucursal (ver [6.9](#69-insumos)).

*Para desactivarla:*

1. Localice la sucursal y presione el icono de **bote de basura**.
2. En la ventana **¿Eliminar sucursal?**, verifique el nombre.
3. Presione **Sí, eliminar**, o **Cancelar** para no hacer cambios.
4. Compruebe el aviso **«Sucursal desactivada correctamente.»** La sucursal cambia a **Inactivo**.

También puede desactivarla al editarla, cambiando **Estado** a **Inactivo**. El efecto es el mismo, pero no aparece la ventana de confirmación.

> 📷 **[Apoyo visual pendiente — Figura 6.2-C]** Ventana de confirmación *¿Eliminar sucursal?* y la fila de la sucursal con estado *Inactivo*.

**Qué cambia cuando una sucursal está inactiva**

| Área | Efecto |
|---|---|
| **Citas nuevas** | La sucursal no se ofrece al agendar y no se pueden registrar citas ni servicios sin cita en ella. |
| **Citas ya agendadas** | **No se cancelan** y siguen sus cambios automáticos de estado (ver [4.3.3](#433-estado-y-progreso-de-la-cita)). Se pueden cancelar, con las reglas habituales, pero **no se puede cambiar su fecha, hora ni barbero**. |
| **Listado y detalle de citas** | En lugar del nombre de la sucursal puede mostrarse el texto genérico *Sucursal*. |
| **Personal** | No se da de baja. En los formularios de *Personal*, la sucursal no se ofrece para nuevas asignaciones; al editar a alguien que ya pertenece a ella, aparece marcada como *(inactiva)*. |
| **Recepcionista de la sucursal** | Conserva su cuenta, pero no puede agendar citas, porque su sucursal no está disponible. |
| **Insumos** | No se eliminan. En *Suministros*, su sucursal se muestra con un guion (—) y la sucursal no aparece en las listas. |
| **Reportes** | Se pueden seguir generando; la sucursal aparece marcada como *(inactiva)*. |

**Reactivar una sucursal**

1. En la pantalla *Sucursales*, presione **Estado** y elija **Inactivos**.
2. Presione el icono de **lápiz** de la sucursal.
3. Cambie **Estado** a **Activo** y presione **Actualizar Sucursal**.
4. Revise a su personal y compruebe en **Agendar Cita** que haya horarios disponibles, como se indica en *Qué hacer después de registrarla*.

No vuelva a registrar una sucursal que está inactiva: el sistema no permite repetir su nombre y, con un nombre distinto, el registro nuevo no tendría su historial.

**Errores frecuentes y cómo resolverlos**

Consulte también los errores comunes del apartado [6.1](#61-conceptos-generales).

| Situación o mensaje | Causa | Qué hacer |
|---|---|---|
| *El nombre es obligatorio.* | El nombre está vacío o solo tiene espacios. | Capture el nombre de la sucursal. |
| *Máximo 50 caracteres.* | El nombre o la calle exceden el límite. | Abrevie el dato. |
| *Máximo 4 caracteres (ej. 123, 12A o S/N).* | El número es demasiado largo o tiene espacios u otros caracteres no admitidos. | Capture solo el número exterior. Si no hay, escriba `S/N` o deje el campo vacío. |
| *Debe tener 5 dígitos.* | El código postal está incompleto o incluye otros caracteres. | Capture los 5 dígitos. |
| *Debe tener 10 dígitos.* | El teléfono está incompleto, es demasiado largo o incluye signos como `+` o paréntesis. | Capture 10 dígitos, sin el código de país. |
| *Ya existe una sucursal con ese nombre.* | Otra sucursal usa el nombre. Puede estar inactiva o a cargo de otro gerente. | Búsquela entre las inactivas y reactívela, o use otro nombre. Si no aparece en su lista, consulte a soporte. |
| *No encontramos la sucursal.* | El registro ya no está disponible. | Recargue la página. |
| *No tienes permiso para administrar sucursales.* | La cuenta no tiene el perfil de gerente o asistente. | Inicie sesión con la cuenta correcta o solicite apoyo. |
| *No se pudieron cargar las sucursales. Intenta de nuevo.* | La lista no se pudo consultar. | Verifique su conexión y presione **Reintentar**. |
| *No se pudo registrar la sucursal.* / *No se pudo actualizar la sucursal.* / *No se pudo eliminar la sucursal.* | La operación falló. | Revise los datos y su conexión, y vuelva a intentar. |
| La sucursal no aparece en **Agendar Cita**. | Está inactiva, o no está a su cargo. | Revise su estado en este catálogo. |
| La sucursal aparece al agendar, pero no hay horarios. | No tiene barberos disponibles, o su agenda no tiene espacios para los servicios elegidos. | Revise los pasos de *Qué hacer después de registrarla* y pruebe con otro día. |

**Recomendaciones de uso**

- **Use nombres que distingan cada local**, como el nombre de la plaza o la zona, para que los clientes elijan la sucursal correcta.
- **Capture la dirección y el teléfono completos** para identificar mejor cada sucursal.
- **Registre como inactiva** una sucursal que todavía no abre y actívela cuando esté lista para recibir citas.
- **Atienda primero las citas, el personal y los insumos** antes de desactivar una sucursal.
- **No reutilice una sucursal para otro local** cambiando su nombre y dirección: su historial de citas y reportes quedaría asociado al local nuevo. Registre una sucursal distinta.

### 6.3 Turnos

**Disponible para:** Gerente/Asistente (página dedicada de administración). El recepcionista no tiene acceso a esta página.

Este apartado describe lo propio del catálogo de turnos. El funcionamiento general de las pantallas (búsqueda, paginación, formularios y confirmaciones) se explica en el apartado [6.1](#61-conceptos-generales).

**Para qué sirve**

Un **turno** es un horario de trabajo con hora de inicio y hora de fin. Cada barbero y cada recepcionista tiene asignado **un turno**.

- En los **barberos**, el turno define las horas en las que se les pueden agendar citas. Solo se ofrecen horarios en los que **la cita completa** cabe dentro del turno y no se empalma con otra cita.
- En los **recepcionistas**, el turno registra su horario de trabajo; no limita su acceso a la plataforma.

La plataforma incluye inicialmente estos dos turnos, que se pueden modificar:

| Turno | Horario | Duración |
|---|---|---|
| **Matutino** | 08:00 - 16:00 | 8 h |
| **Vespertino** | 12:00 - 20:00 | 8 h |

**Quién accede**

Solo el **gerente o asistente**, desde **Gestión › Turnos**.

> **Importante:** los turnos son **compartidos por todas las sucursales**. Al editar un turno cambia el horario de todo el personal que lo tiene asignado, incluido el de sucursales a cargo de otros gerentes. Pónganse de acuerdo antes de modificarlo.

**Campos y reglas**

| Campo en el formulario | ¿Obligatorio? | Reglas | Ejemplo |
|---|---|---|---|
| **Nombre del Turno** | Sí | Hasta 50 caracteres. No puede repetirse; no se distinguen mayúsculas de minúsculas. | Intermedio |
| **Hora de inicio** | Sí | Hora válida. | 10:00 |
| **Hora de fin** | Sí | Posterior a la hora de inicio. | 18:00 |

Reglas del horario:

- La duración debe ser de **exactamente 4, 6 u 8 horas**. Por ejemplo, de 10:00 a 18:00 es válido, pero de 10:00 a 17:30 no.
- El turno debe comenzar y terminar **el mismo día**: no puede cruzar la medianoche.
- **No puede haber dos turnos con el mismo horario**, aunque tengan nombres distintos.
- Los turnos **sí pueden traslaparse**, como ocurre con el Matutino y el Vespertino iniciales.
- El sistema **no comprueba que el turno coincida con el horario de apertura de la barbería**. Verifique las horas antes de guardar.
- El campo de hora usa el formato configurado en su dispositivo, que puede ser de 12 horas (a. m. / p. m.). La tabla muestra las horas en formato de **24 horas**.

Los turnos **no definen días de la semana ni descansos**. El horario se aplica a todos los días en que se agendan citas, de lunes a sábado, y no es posible registrar en él una hora de comida.

> **Sugerencia:** los horarios de cita se calculan en intervalos de 15 minutos a partir del inicio del turno o del fin de una cita. Para que resulten fáciles de comunicar, haga que el turno comience en la hora en punto o a los 15, 30 o 45 minutos.

**Consultar turnos**

1. En el menú de navegación, presione **Gestión** y después **Turnos**.
2. Revise la tabla. Los turnos aparecen ordenados por **hora de inicio**.

   | Columna | Qué muestra |
   |---|---|
   | **ID** | Posición del registro en la lista (ver [6.1](#61-conceptos-generales)). |
   | **Turno** | Nombre del turno. |
   | **Horario** | Hora de inicio y de fin. |
   | **Duración** | Horas que dura el turno. |
   | **Acciones** | Editar y eliminar. |

3. Para localizar un turno, escriba en la barra de búsqueda su **nombre** o una **hora** (por ejemplo, `12:00`). Este catálogo no tiene filtros ni estados.

**Saber quién tiene asignado un turno**

La pantalla *Turnos* no indica quién usa cada uno. Para saberlo:

1. Entre a **Personal**.
2. Escriba el nombre del turno en la barra de búsqueda.
3. Revise la lista con el filtro **Estado** en **Activos** y después en **Inactivos**.
4. Compruebe la información del turno en cada resultado, ya que la búsqueda también puede coincidir con otros datos.

En *Personal* solo aparece la gente de **las sucursales a su cargo**. Si el turno también se usa en otras, consulte a sus gerentes.

> 📷 **[Apoyo visual pendiente — Figura 6.3-A]** Pantalla *Turnos* con el botón *Nuevo Turno*, la barra de búsqueda y la tabla con los turnos Matutino y Vespertino.

**Registrar un turno**

1. En la pantalla *Turnos*, revise que no exista uno con el mismo nombre u horario.
2. Presione **Nuevo Turno**.
3. En la ventana **Registrar nuevo turno**, capture el **Nombre del Turno**.
4. Indique la **Hora de inicio** y la **Hora de fin**. Cuando el horario es válido, la ventana muestra la **Duración del turno**.
5. Presione **Guardar Turno**. Mientras se procesa, el botón muestra *Guardando...*
6. Compruebe el aviso **«Turno registrado correctamente.»** El turno aparece al principio de la lista; al volver a cargar la pantalla ocupa su lugar según la hora de inicio.

Registrar un turno no lo asigna a nadie. Para usarlo, selecciónelo al registrar o editar a un integrante en **Personal** (ver [6.6](#66-personal)).

> 📷 **[Apoyo visual pendiente — Figura 6.3-B]** Ventana *Registrar nuevo turno* con un horario válido y el recuadro *Duración del turno*.

**Editar un turno**

Antes de cambiar el **horario**, tenga presente que:

- La disponibilidad de **todos los barberos** con ese turno cambia al guardar.
- Las citas ya agendadas **no se mueven ni se cancelan**, aunque queden fuera del horario nuevo.
- El sistema **no le advierte** si hay citas afectadas y no notifica a los clientes.
- Una cita que quede fuera del horario solo puede reprogramarse a un horario disponible según el turno nuevo. Si se cambian sus servicios sin cambiar fecha, hora ni barbero, se rechaza si la nueva duración termina después del fin del turno.

*Antes de cambiar el horario:*

1. Identifique a los barberos con ese turno, como se indica en *Saber quién tiene asignado un turno*.
2. En **Citas**, revise las citas pendientes de esos barberos. La columna del barbero permite identificarlas; sin indicar fechas, el listado muestra de hoy a los próximos 30 días (ver [5.2.3](#523-consultar-y-filtrar-citas)).
3. Reprograme, reasigne o cancele las citas que no podrán atenderse y avise a los clientes (ver [5.2.4](#524-editar-o-reprogramar-una-cita) y [5.2.5](#525-cancelar-una-cita)). Como el horario nuevo todavía no está disponible, las citas que deban moverse a horas que solo existen en él tendrán que reprogramarse después de guardar.

*Para editarlo:*

1. Localice el turno y presione el icono de **lápiz**.
2. En la ventana **Editar turno**, modifique el nombre o las horas.
3. Presione **Actualizar Turno**.
4. Compruebe el aviso **«Turno actualizado correctamente.»**
5. Si cambió el horario, entre a **Agendar Cita** y compruebe las horas disponibles, sin completar la reserva. Revise nuevamente las citas pendientes.

> **¿Cambiar el turno o cambiar de turno a una persona?** Si el cambio es para **una sola persona**, no edite el turno: asígnele otro desde **Personal**. A un **barbero** con citas Agendadas, Reagendadas o Iniciadas no se le puede cambiar el turno hasta atender esa condición (ver [6.6](#66-personal)).

**Eliminar un turno**

> ⚠️ La eliminación de un turno es **definitiva**: no queda como inactivo ni puede reactivarse.

Un turno **solo puede eliminarse** si cumple las dos condiciones:

- **No es el único turno** registrado.
- **No tiene ningún barbero ni recepcionista asignado**, en ninguna sucursal. El personal **dado de baja también cuenta**.

*Para liberar un turno:*

1. Si es el único turno, registre otro.
2. Identifique al personal que lo tiene asignado, como se indica en *Saber quién tiene asignado un turno*.
3. En **Personal**, edite a cada integrante **activo** y asígnele otro turno. En el caso de los barberos, atienda primero sus citas pendientes.
4. Si hay personal **dado de baja** con ese turno, no se puede editar directamente. Para cambiarlo:
   1. Reactívelo desde **Nuevo Personal**, con su rol y correo (ver [6.6](#66-personal)). La reactivación conserva el turno anterior.
   2. Edítelo y asígnele otro turno.
   3. Vuelva a darlo de baja.

   Mientras está reactivado, esa persona vuelve a estar activa: un barbero puede recibir citas y un recepcionista puede ingresar con la contraseña nueva. Complete los tres pasos de inmediato y no comparta esa contraseña. Si no necesita eliminar el turno, es preferible conservarlo.

*Para eliminarlo:*

1. Localice el turno y presione el icono de **bote de basura**.
2. En la ventana **¿Eliminar turno?**, verifique el nombre y el horario.
3. Presione **Sí, eliminar**, o **Cancelar** para no hacer cambios.
4. Compruebe el aviso **«Turno eliminado correctamente.»** El turno desaparece de la tabla.

> 📷 **[Apoyo visual pendiente — Figura 6.3-C]** Ventana de confirmación *¿Eliminar turno?* con el nombre y el horario del turno.

**Errores frecuentes y cómo resolverlos**

Consulte también los errores comunes del apartado [6.1](#61-conceptos-generales). En este catálogo, cuando el servidor rechaza una operación, el mensaje es **general y no indica la causa**; use esta tabla para identificarla.

| Situación o mensaje | Causa | Qué hacer |
|---|---|---|
| *El nombre es obligatorio.* | El nombre está vacío o solo tiene espacios. | Capture el nombre del turno. |
| *La hora de inicio es obligatoria.* / *La hora de fin es obligatoria.* | La hora está vacía o incompleta. | Complete la hora; si su dispositivo usa 12 horas, indique también a. m. o p. m. |
| *La hora de fin debe ser posterior a la de inicio.* | El turno termina antes de empezar, a la misma hora o cruza la medianoche. | Corrija las horas; revise a. m. y p. m. |
| *El turno debe durar 4, 6, 8 horas.* | La duración no es de 4, 6 u 8 horas exactas. | Ajuste la hora de inicio o de fin. |
| *No se pudo registrar el turno.* | Las causas habituales son que el nombre o el horario ya existen, o que el nombre tiene más de 50 caracteres. | Busque en la tabla un turno con ese nombre u horario, y revise la longitud del nombre. |
| *No se pudo actualizar el turno.* | Las mismas causas, comparando con los demás turnos, o el turno ya no existe. | Revise el nombre y el horario. Si no encuentra la causa, recargue la página. |
| *No se pudo eliminar el turno.* | Es el único turno, tiene personal asignado (activo, dado de baja o de otra sucursal) o ya no existe. | Siga los pasos de *Para liberar un turno*. Si en sus sucursales nadie lo usa, consulte a los demás gerentes. |
| *No se pudieron cargar los turnos. Intenta de nuevo.* | La lista no se pudo consultar. | Verifique su conexión y presione **Reintentar**. |
| Dejaron de aparecer horarios de un barbero al agendar. | Cambió su turno, la cita no cabe completa en él o sus horas ya están ocupadas. | Revise su turno en **Personal**, la duración de los servicios y sus citas del día. |

**Recomendaciones de uso**

- **Use nombres que identifiquen el horario**, como *Matutino*, *Intermedio* o *Sábado corto*. El nombre es solo una etiqueta: un turno llamado *Sábado corto* también aplicaría de lunes a sábado.
- **Registre un turno nuevo** cuando solo parte del personal vaya a tener otro horario, en lugar de modificar uno compartido.
- **Revise las citas pendientes** antes de cambiar un horario, porque el sistema no las protege ni las ajusta.
- **Avise a los demás gerentes** antes de editar o eliminar un turno.
- **No use cambios de turno para una ausencia de un día**: afectarían todas las fechas y a todo el personal asignado.

### 6.4 Categorías de servicios

**Disponible para:** Gerente/Asistente (administración) · Recepcionista (solo consulta)

Este apartado describe lo propio del catálogo de categorías de servicios. El funcionamiento general de las pantallas (búsqueda, paginación, formularios y confirmaciones) se explica en el apartado [6.1](#61-conceptos-generales).

**Para qué sirve**

Una **categoría de servicios** agrupa servicios relacionados, como los cortes de cabello o los servicios de barba. **Cada servicio pertenece a una sola categoría** y una categoría puede tener varios servicios.

Las categorías permiten:

- **Organizar el catálogo** de servicios.
- **Filtrar por categoría** en la pantalla *Servicios ofrecidos* (ver [6.5](#65-servicios)).
- **Desactivar de una vez** todos los servicios de un grupo.

Al **agendar una cita** se eligen directamente los servicios; no se pide una categoría. Debe existir al menos una categoría activa para poder registrar un servicio.

**Quién accede**

| Perfil | Ruta en el menú | Qué puede hacer |
|---|---|---|
| **Gerente / Asistente** | **Gestión › Categorías de servicios** | Consultar, crear, editar, desactivar y reactivar categorías. |
| **Recepcionista** | **Servicios › Categorías de servicios** | Consultar, buscar y filtrar. |

> **Importante:** las categorías son **compartidas por todas las sucursales**. Desactivar una categoría retira sus servicios en **toda la barbería**.

**Campos y reglas**

| Campo en el formulario | ¿Obligatorio? | Reglas | Ejemplo |
|---|---|---|---|
| **Nombre** | Sí | Hasta 100 caracteres. No puede coincidir con el de otra categoría, aunque esté inactiva; no se distinguen mayúsculas de minúsculas. | Cortes de cabello |
| **Descripción** | No | Texto que explica qué servicios agrupa la categoría. | Cortes y arreglo del cabello |
| **Estado** | Sí | **Activo** o **Inactivo**. En una categoría nueva aparece seleccionado **Activo**. | Activo |

**Consultar categorías (gerente y recepcionista)**

1. Abra la pantalla desde la ruta que corresponde a su perfil.
2. Revise la tabla. Las categorías aparecen en **orden alfabético** por nombre.

   | Columna | Qué muestra |
   |---|---|
   | **ID** | Posición del registro en la lista (ver [6.1](#61-conceptos-generales)). |
   | **Nombre** | Nombre de la categoría. |
   | **Descripción** | Descripción capturada. Si es larga, aparece recortada; en una computadora, coloque el cursor sobre ella para verla completa. Un guion (—) indica que no tiene descripción. |
   | **Servicios** | Servicios activos respecto del total de la categoría. Por ejemplo, **3 / 4 activos** significa que 3 de sus 4 servicios están activos. |
   | **Estado** | **Activo** o **Inactivo**. |
   | **Acciones** | Solo para el gerente o asistente: editar y, en las categorías activas, eliminar. |

3. Para localizar una categoría, escriba en la barra de búsqueda parte de su **nombre** o **descripción**.
4. Para ver solo las categorías activas o inactivas, presione **Estado** y elija **Activos** o **Inactivos**. Con **Todos** se muestran ambas.

Para saber **qué servicios** tiene una categoría, abra **Servicios ofrecidos**, presione el filtro **Categoría** y elíjala (ver [6.5](#65-servicios)).

El **recepcionista** ve el aviso **«Modo consulta: solo el gerente puede registrar, editar o eliminar categorías.»** Su pantalla no tiene el botón **Nueva Categoría** ni la columna **Acciones**.

> 📷 **[Apoyo visual pendiente — Figura 6.4-A]** Pantalla *Categorías de servicios* del gerente, con la columna *Servicios* y una categoría activa y otra inactiva.
>
> 📷 **[Apoyo visual pendiente — Figura 6.4-B]** La misma pantalla en *Modo consulta* del recepcionista.

**Registrar una categoría (gerente)**

1. Busque el nombre, también entre las categorías inactivas, para confirmar que no exista.
2. Presione **Nueva Categoría**.
3. En la ventana **Registrar nueva categoría**, capture el **Nombre**.
4. Si lo desea, capture la **Descripción**.
5. En **Estado**, deje **Activo** para poder asignarle servicios. Una categoría inactiva no se ofrece al registrar un servicio.
6. Presione **Guardar Categoría**. Mientras se procesa, el botón muestra *Guardando...*
7. Compruebe el aviso **«Categoría registrada correctamente.»** La categoría aparece al principio de la lista, con **0 / 0 activos**; al volver a cargar la pantalla ocupa su lugar en el orden alfabético.

La categoría todavía no ofrece nada para agendar. El siguiente paso es registrar o mover servicios a ella desde **Servicios ofrecidos** (ver [6.5](#65-servicios)).

> 📷 **[Apoyo visual pendiente — Figura 6.4-C]** Ventana *Registrar nueva categoría* con los campos completos.

**Editar una categoría (gerente)**

1. Localice la categoría y presione el icono de **lápiz**.
2. En la ventana **Editar categoría**, modifique el nombre o la descripción. Para quitar la descripción, deje el campo vacío.
3. Revise el campo **Estado**. Cambiarlo a **Inactivo** desactiva la categoría y sus servicios (ver *Desactivar una categoría*).
4. Presione **Actualizar Categoría**.
5. Compruebe el aviso **«Categoría actualizada correctamente.»**

Al cambiar el nombre o la descripción de una categoría activa, sus servicios continúan asignados a ella y conservan su estado.

> **Importante:** cada vez que guarda una categoría con estado **Inactivo**, se desactivan los servicios de ella que estén activos, aunque solo haya corregido el nombre o la descripción.

**Desactivar una categoría (gerente)**

En este catálogo, **eliminar no borra la categoría**: la deja **Inactiva** y conserva su información.

> ⚠️ Al desactivar una categoría **también se desactivan todos sus servicios**. Reactivar después la categoría **no** los reactiva.

*Antes de desactivarla:*

1. En **Servicios ofrecidos**, filtre por la categoría y por **Estado › Activos**.
2. **Anote los servicios activos.** Esa lista le servirá si después reactiva la categoría, porque el sistema no distingue cuáles ya estaban inactivos.
3. Si algún servicio debe seguir disponible, **muévalo antes a otra categoría activa**: edítelo, cambie su **Categoría** y guarde (ver [6.5](#65-servicios)).
4. Confirme que quedará al menos un servicio activo en el catálogo. Sin servicios activos no se pueden agendar citas nuevas.

*Para desactivarla:*

1. Localice la categoría y presione el icono de **bote de basura**.
2. En la ventana **¿Eliminar categoría?**, verifique el nombre y la cantidad de servicios activos que se desactivarán.
3. Presione **Sí, eliminar**, o **Cancelar** para no hacer cambios.
4. Compruebe el aviso **«Categoría eliminada correctamente.»** La categoría cambia a **Inactivo** y su contador de servicios activos queda en **0**.

También puede desactivarla al editarla, cambiando **Estado** a **Inactivo**. En lugar de la ventana de confirmación, el formulario muestra una **advertencia** con la cantidad de servicios activos que se desactivarán. El cambio se aplica al presionar **Actualizar Categoría**.

> 📷 **[Apoyo visual pendiente — Figura 6.4-D]** Ventana de confirmación *¿Eliminar categoría?* y advertencia de desactivación en el formulario de edición.

**Qué cambia al desactivar una categoría**

| Área | Efecto |
|---|---|
| **Sus servicios** | Quedan **inactivos** y se conservan asignados a la categoría. |
| **Citas nuevas** | Esos servicios dejan de ofrecerse. |
| **Citas ya agendadas** | No se cancelan. Conservan sus servicios, con la duración y el precio que tenían al agregarse a la cita. |
| **Registro de servicios** | La categoría no se ofrece para servicios nuevos. |
| **Filtros y consultas** | La categoría sigue disponible en las consultas del personal. |

**Reactivar una categoría (gerente)**

Reactive **primero la categoría y después sus servicios**.

1. En *Categorías de servicios*, presione **Estado** y elija **Inactivos**.
2. Presione el icono de **lápiz** de la categoría.
3. Cambie **Estado** a **Activo** y presione **Actualizar Categoría**.
4. Entre a **Servicios ofrecidos** y filtre por la categoría y por **Estado › Inactivos**.
5. Edite **cada servicio** que deba volver a ofrecerse, cambie su **Estado** a **Activo** y guarde (ver [6.5](#65-servicios)). Revise también su precio y duración.
6. Regrese a *Categorías de servicios* y compruebe el contador de la columna **Servicios**.

> ⚠️ El sistema permite activar un servicio aunque su categoría siga inactiva, y ese servicio **sí se ofrece al agendar**. Para evitar inconsistencias, active siempre primero la categoría.

**Errores frecuentes y cómo resolverlos**

Consulte también los errores comunes del apartado [6.1](#61-conceptos-generales).

| Situación o mensaje | Causa | Qué hacer |
|---|---|---|
| *El nombre es obligatorio.* | El nombre está vacío o solo tiene espacios. | Capture el nombre de la categoría. |
| *Máximo 100 caracteres.* | El nombre excede el límite. | Abrevie el nombre y use la descripción para el detalle. |
| *Ya existe una categoría con ese nombre.* | Otra categoría usa el nombre; puede estar inactiva. | Búsquela con el filtro **Inactivos** y reactívela, o use otro nombre. |
| *La categoría ya no existe. Actualiza la lista.* | El registro ya no está disponible. | Recargue la página. |
| *No tienes permiso para administrar las categorías.* | La cuenta no tiene el perfil de gerente o asistente. | Inicie sesión con la cuenta correcta o solicite apoyo. |
| *No se pudieron cargar las categorías. Intenta de nuevo.* | No se pudo consultar la información de las categorías o de sus servicios. | Verifique su conexión y presione **Reintentar**. |
| *No se pudo registrar la categoría.* / *No se pudo actualizar la categoría.* / *No se pudo eliminar la categoría.* | La operación falló. | Revise los datos y su conexión, y vuelva a intentar. |
| La categoría no aparece al registrar un servicio. | Está inactiva. | Reactívela. Si la acaba de crear en otra pestaña o equipo, recargue la página. |
| Reactivó la categoría y sus servicios siguen sin ofrecerse. | La reactivación no incluye a los servicios. | Reactive cada servicio desde **Servicios ofrecidos**. |
| Desaparecieron varios servicios al agendar. | Es posible que se haya desactivado su categoría. | El gerente o asistente puede revisar el estado de la categoría y de sus servicios. |
| No aparece el botón para crear ni la columna *Acciones*. | Su perfil tiene acceso de solo consulta. | Solicite el cambio al gerente o asistente. |

**Recomendaciones de uso**

- **Use pocas categorías y bien diferenciadas**, de modo que cada servicio tenga una ubicación evidente.
- **No incluya precios, promociones ni nombres de sucursales** en el nombre de la categoría. El catálogo se comparte entre todas las sucursales.
- **Renombre para corregir o aclarar**, no para convertir una categoría en otra distinta. Si cambia el tipo de servicios que agrupa, registre una categoría nueva.
- **No desactive una categoría para retirar un solo servicio**; desactive únicamente ese servicio.
- **Anote los servicios activos** antes de desactivar una categoría, sobre todo si es un cambio temporal.
- **Realice los cambios masivos cuando haya poca actividad** y avise al personal, ya que afectan de inmediato a las citas nuevas de todas las sucursales.

### 6.5 Servicios

**Disponible para:** Gerente/Asistente (administración) · Recepcionista (solo consulta)

Este apartado describe lo propio del catálogo de servicios. El funcionamiento general de las pantallas (búsqueda, paginación, formularios y confirmaciones) se explica en el apartado [6.1](#61-conceptos-generales).

**Para qué sirve**

Un **servicio** es cada trabajo que la barbería ofrece al cliente, como un corte de cabello o un arreglo de barba. Es lo que se elige al **agendar una cita** (ver [5.2](#52-citas)) y define dos datos que afectan directamente a la operación:

- Su **duración**, con la que el sistema calcula los horarios disponibles.
- Su **precio**, con el que calcula el total de la cita.

En la lista de servicios de la pantalla para agendar, cada opción muestra el **nombre**, la **duración** y el **precio**. Debe existir al menos un servicio activo para poder agendar citas.

**Quién accede**

| Perfil | Ruta en el menú | Qué puede hacer |
|---|---|---|
| **Gerente / Asistente** | **Gestión › Servicios ofrecidos** | Consultar, crear, editar, desactivar y reactivar servicios. |
| **Recepcionista** | **Servicios › Servicios ofrecidos** | Consultar, buscar y filtrar. |

> **Importante:** los servicios son **compartidos por todas las sucursales**. Cada servicio tiene **un solo precio y una sola duración** para toda la barbería, y cualquier cambio se aplica a todas las sucursales.

**Campos y reglas**

Antes de registrar un servicio debe existir una **categoría activa** (ver [6.4](#64-categorías-de-servicios)).

| Campo en el formulario | ¿Obligatorio? | Reglas | Ejemplo |
|---|---|---|---|
| **Nombre** | Sí | Hasta 150 caracteres. No puede coincidir con el de otro servicio, aunque esté inactivo o pertenezca a otra categoría. No se distinguen mayúsculas de minúsculas, pero sí los acentos. | Corte clásico |
| **Categoría** | Sí | Se elige de la lista, que muestra las categorías activas. Al editar un servicio de una categoría inactiva, esta aparece también, marcada como **(inactiva)**. | Cortes de cabello |
| **Estado** | Sí | **Activo** o **Inactivo**. En un servicio nuevo aparece seleccionado **Activo**. | Activo |
| **Duración (minutos)** | Sí | Número entero mayor que 0, expresado en minutos. Una hora y media se captura como 90. | 30 |
| **Precio (MXN)** | Sí | Número igual o mayor que 0, con máximo 2 decimales. Use punto decimal, sin signo de pesos ni separadores de miles. | 250.00 |
| **Descripción** | No | Detalle del servicio. | Corte con tijera y máquina |

**Sobre la duración**

Una cita ocupa la **suma de las duraciones** de todos sus servicios, y ese tiempo debe caber **sin interrupciones** en un espacio libre del turno del barbero (ver [6.3](#63-turnos)). Si un servicio, o la combinación elegida, dura más que ese espacio, no aparecen horarios. Capture el tiempo real que el servicio ocupa al barbero.

> **Sugerencia:** escriba la duración con el teclado. Las flechas del campo pueden proponer valores como 31 o 36 en lugar de múltiplos de 5.

**Consultar servicios (gerente y recepcionista)**

1. Abra la pantalla *Servicios ofrecidos* desde la ruta que corresponde a su perfil.
2. Revise la tabla. Los servicios aparecen en **orden alfabético** por nombre.

   | Columna | Qué muestra |
   |---|---|
   | **ID** | Posición del registro en la lista (ver [6.1](#61-conceptos-generales)). |
   | **Nombre** | Nombre del servicio y, debajo, su descripción. Si es larga, aparece recortada; en una computadora, coloque el cursor sobre ella para verla completa. |
   | **Categoría** | Categoría a la que pertenece. |
   | **Duración** | Tiempo del servicio, por ejemplo **30 min**, **1 h** o **1 h 30 min**. |
   | **Precio** | Precio en pesos mexicanos. |
   | **Estado** | **Activo** o **Inactivo**. |
   | **Acciones** | Solo para el gerente o asistente: editar y, en los servicios activos, eliminar. |

3. Para localizar un servicio, escriba en la barra de búsqueda parte de su **nombre**, **descripción** o **categoría**.
4. Para ver los servicios de un grupo, presione **Categoría** y elíjalo. Con **Todas** se muestran los de cualquier categoría.
5. Para filtrar por disponibilidad, presione **Estado** y elija **Activos** o **Inactivos**. Con **Todos** se muestran ambos.

Puede combinar la búsqueda con los dos filtros. Si ningún servicio cumple las condiciones, aparece **«No se encontraron servicios con esos criterios.»**

El **recepcionista** ve el aviso **«Modo consulta: solo el gerente puede registrar, editar o eliminar servicios.»** Su pantalla no tiene el botón **Nuevo Servicio** ni la columna **Acciones**.

> 📷 **[Apoyo visual pendiente — Figura 6.5-A]** Pantalla *Servicios ofrecidos* del gerente, con los filtros *Categoría* y *Estado*, un servicio activo y otro inactivo.
>
> 📷 **[Apoyo visual pendiente — Figura 6.5-B]** La misma pantalla en *Modo consulta* del recepcionista.

**Registrar un servicio (gerente)**

1. Busque el nombre, sin filtros activos, para confirmar que el servicio no exista, ni siquiera como inactivo. Revise también las variantes con y sin acentos.
2. Presione **Nuevo Servicio**.
3. En la ventana **Registrar nuevo servicio**, capture el **Nombre**.
4. Elija la **Categoría**.
5. En **Estado**, deje **Activo** para que se pueda agendar, o elija **Inactivo** si todavía no debe ofrecerse.
6. Capture la **Duración (minutos)** y el **Precio (MXN)**.
7. Si lo desea, capture la **Descripción**.
8. Revise los datos y presione **Guardar Servicio**. Mientras se procesa, el botón muestra *Guardando...*
9. Compruebe el aviso **«Servicio registrado correctamente.»** El servicio aparece al principio de la lista; al volver a cargar la pantalla ocupa su lugar en el orden alfabético.

Si el servicio quedó activo, estará disponible para las citas nuevas de todas las sucursales. Quien ya tenga abierta la pantalla para agendar debe recargarla para verlo.

> 📷 **[Apoyo visual pendiente — Figura 6.5-C]** Ventana *Registrar nuevo servicio* con los campos completos.

**Editar un servicio (gerente)**

1. Localice el servicio y presione el icono de **lápiz**.
2. En la ventana **Editar servicio**, modifique los datos necesarios. Para quitar la descripción, deje el campo vacío.
3. Revise especialmente el **Precio**, la **Duración** y el **Estado**.
4. Presione **Actualizar Servicio**. Mientras se procesa, el botón muestra *Actualizando...*
5. Compruebe el aviso **«Servicio actualizado correctamente.»**

**Qué cambia al editar un servicio**

| Dato modificado | Citas nuevas | Citas ya registradas |
|---|---|---|
| **Precio** | Usan el precio nuevo. | **Conservan** el precio que tenían. |
| **Duración** | Los horarios se calculan con la duración nueva. | **Conservan** su duración y su horario. |
| **Nombre** | Muestran el nombre nuevo. | **También muestran el nombre nuevo**, incluso las anteriores. |
| **Categoría** | El servicio se agrupa en la categoría nueva. | No cambian su precio, duración ni horario. |

El precio y la duración se conservan también al **editar o reprogramar** una cita, mientras el servicio permanezca en ella. En cambio, un servicio que se **agrega** a una cita toma los valores vigentes en ese momento. Esto incluye el caso de quitarlo, guardar y volver a agregarlo después.

Al agendar, la cita se registra con el precio y la duración **vigentes al confirmarla**. Si cambia estos datos mientras alguien está agendando, esa persona debe recargar la pantalla para ver los valores actualizados.

**Desactivar un servicio (gerente)**

En este catálogo, **eliminar no borra el servicio**: lo deja **Inactivo** y conserva su información.

*Antes de desactivarlo:*

1. Confirme que quedará al menos un servicio activo en el catálogo. Sin servicios activos no se pueden agendar citas nuevas.
2. Si la barbería ya no podrá realizar el servicio, revise las citas pendientes que lo incluyen y avise a los clientes. El sistema **no cancela ni modifica** esas citas.

*Para desactivarlo:*

1. Localice el servicio y presione el icono de **bote de basura**.
2. En la ventana **¿Eliminar servicio?**, verifique el nombre.
3. Presione **Sí, eliminar**, o **Cancelar** para no hacer cambios.
4. Compruebe el aviso **«Servicio eliminado correctamente.»** El servicio permanece en la lista con estado **Inactivo**.

También puede desactivarlo al editarlo, cambiando **Estado** a **Inactivo** y presionando **Actualizar Servicio**. En este caso no aparece una ventana de confirmación.

> 📷 **[Apoyo visual pendiente — Figura 6.5-D]** Ventana de confirmación *¿Eliminar servicio?*

**Qué cambia al desactivar un servicio**

| Área | Efecto |
|---|---|
| **Citas nuevas** | El servicio deja de ofrecerse. |
| **Citas pendientes que lo incluyen** | No se cancelan. Conservan el servicio, con su precio y duración, aunque se editen o reprogramen. |
| **Edición de citas** | No se puede agregar el servicio a una cita que no lo tenga. Si lo quita y guarda, no podrá volver a agregarlo mientras esté inactivo. |
| **Nombre en las citas** | El personal sigue viendo el nombre. En las citas que consulta el cliente aparece como **«Servicio»**, sin su nombre. |
| **Catálogo** | Permanece visible para el personal como **Inactivo** y su nombre sigue ocupado. |
| **Su categoría** | Disminuye la cantidad de servicios activos. La categoría no cambia de estado. |

**Reactivar un servicio (gerente)**

1. Presione **Estado** y elija **Inactivos**.
2. Presione el icono de **lápiz** del servicio.
3. Revise la **Categoría**. Si aparece marcada como **(inactiva)**, elija una categoría activa o cierre la ventana y reactive primero la categoría (ver [6.4](#64-categorías-de-servicios)).
4. Compruebe que el **Precio** y la **Duración** sigan vigentes.
5. Cambie **Estado** a **Activo** y presione **Actualizar Servicio**.

> ⚠️ El sistema no impide activar un servicio de una categoría inactiva, y ese servicio **sí se ofrece al agendar**. Antes de guardar, verifique que la categoría no esté marcada como **(inactiva)**.

**Errores frecuentes y cómo resolverlos**

Consulte también los errores comunes del apartado [6.1](#61-conceptos-generales).

| Situación o mensaje | Causa | Qué hacer |
|---|---|---|
| *El nombre es obligatorio.* | El nombre está vacío o solo tiene espacios. | Capture el nombre del servicio. |
| *Máximo 150 caracteres.* | El nombre excede el límite. | Abrevie el nombre y use la descripción para el detalle. |
| *Ya existe un servicio con ese nombre.* | Otro servicio usa el nombre; puede estar inactivo o en otra categoría. | Búsquelo sin filtros. Si está inactivo y es el mismo servicio, reactívelo; de lo contrario, use otro nombre. |
| *Selecciona una categoría.* | No se eligió una categoría. | Elija una de la lista. |
| La lista de categorías está vacía o falta una. | No hay categorías activas, o la que busca está inactiva. | Registre o reactive la categoría (ver [6.4](#64-categorías-de-servicios)). Si el cambio se hizo en otra pestaña o equipo, recargue la página. |
| *La duración es obligatoria.* | El campo está vacío o no contiene un número válido. | Capture los minutos usando solo números. |
| *Debe ser un número entero de minutos.* | La duración tiene decimales. | Convierta el tiempo a minutos completos. |
| *Debe ser mayor a 0.* | La duración es cero o negativa. | Capture una duración positiva. |
| *El precio es obligatorio.* | El campo está vacío o no contiene un número válido. | Capture el precio sin signos ni comas. |
| *Ingresa un precio válido.* | El valor no se reconoce como un número. | Capture solo números y, si hay centavos, un punto decimal. |
| *No puede ser negativo.* | El precio es menor que 0. | Capture un precio igual o mayor que 0. |
| *Máximo 2 decimales.* | El precio no tiene un formato de pesos y centavos. | Use como máximo 2 decimales, por ejemplo *250.50*. |
| *La categoría seleccionada ya no existe. Actualiza la lista.* | La categoría elegida ya no está disponible. | Recargue la página y elija otra. |
| *El servicio ya no existe. Actualiza la lista.* | El registro ya no está disponible. | Recargue la página. |
| *No tienes permiso para administrar los servicios.* | La cuenta no tiene el perfil de gerente o asistente. | Inicie sesión con la cuenta correcta o solicite apoyo. |
| *No se pudieron cargar los servicios. Intenta de nuevo.* | No se pudo consultar la información de los servicios o de sus categorías. | Verifique su conexión y presione **Reintentar**. |
| *No se pudo registrar el servicio.* / *No se pudo actualizar el servicio.* / *No se pudo eliminar el servicio.* | La operación falló. | Revise los datos y su conexión, y vuelva a intentar. |
| No aparecen horarios al agendar. | Entre otras causas, la duración total puede no caber en el tiempo libre de los barberos. | Pruebe otra fecha. El gerente o asistente puede confirmar que las duraciones estén bien capturadas. |
| Un servicio no aparece al agendar. | Está inactivo, o la pantalla se abrió antes de registrarlo o reactivarlo. | Recargue la página. Si continúa sin aparecer, revise su estado en el catálogo. |
| No aparece el botón para crear ni la columna *Acciones*. | Su perfil tiene acceso de solo consulta. | Solicite el cambio al gerente o asistente. |

**Recomendaciones de uso**

- **Use nombres claros que el cliente entienda.** Escriba los acentos de forma consistente para evitar registros casi iguales.
- **Registre variantes como servicios distintos** cuando cambien el precio o la duración, y diferéncielas en el nombre.
- **No incluya el precio ni la duración en el nombre**: el sistema ya los muestra y el texto podría quedar desactualizado.
- **Renombre para corregir o aclarar**, no para convertir un servicio en otro: las citas anteriores mostrarían el nombre nuevo. Para un servicio diferente, registre uno nuevo y desactive el anterior si ya no se ofrece.
- **Evite registrar como servicios separados opciones que no puedan combinarse**, porque al agendar se pueden elegir varios en una misma cita.
- **Tenga cuidado con los servicios de $0.00.** En una cita con recompensa de fidelidad, el servicio gratuito es **el más barato**, por lo que la recompensa se aplicaría al de $0.00 y no habría descuento en el total (ver [4.7](#47-programa-de-fidelidad)).
- **Comunique los cambios de precio.** Las citas ya registradas conservan el precio anterior, así que podrán cobrarse importes distintos por el mismo servicio.
- **Desactive el servicio si la suspensión es temporal** y reactívelo después, en lugar de registrarlo de nuevo.

### 6.6 Personal

**Disponible para:** Gerente/Asistente

Este apartado describe lo propio del catálogo de personal, que incluye a **barberos y recepcionistas**. El funcionamiento general de las pantallas (búsqueda, paginación, formularios y confirmaciones) se explica en el apartado [6.1](#61-conceptos-generales).

**Para qué sirve**

En la pantalla **Personal** se registra a quienes trabajan en cada sucursal y se define **dónde** y en qué **turno** lo hacen. Los dos roles se comportan de forma distinta:

| Aspecto | Barbero | Recepcionista |
|---|---|---|
| **¿Inicia sesión en la plataforma?** | No. No tiene cuenta ni contraseña. | Sí, con su correo y contraseña. |
| **Para qué se registra** | Atender citas. Al agendar, se ofrecen los barberos de la sucursal elegida, con horarios según su turno. | Operar las funciones de recepción de su sucursal. |
| **Condiciones para darlo de baja** | No debe tener citas pendientes o en curso. | No depende de las citas. |

**Quién accede**

| Perfil | Ruta en el menú | Qué puede hacer |
|---|---|---|
| **Gerente / Asistente** | **Personal** | Consultar, registrar, editar, dar de baja y reactivar al personal de las sucursales a su cargo. |
| **Recepcionista** | Sin acceso. | — |

**Campos y reglas**

Antes de registrar a una persona debe existir una **sucursal activa** a su cargo (ver [6.2](#62-sucursales)) y un **turno** (ver [6.3](#63-turnos)).

| Campo en el formulario | ¿Obligatorio? | Reglas | Ejemplo |
|---|---|---|---|
| **Nombre Completo** | Sí | Al menos un nombre y un apellido. El nombre y los apellidos deben tener cada uno 2 caracteres o más, hasta 100. | Carlos Mendoza |
| **Teléfono** | Sí | 10 dígitos. Puede separarlos con espacios o guiones. | 667 123 4567 |
| **Correo Electrónico** | Sí | Formato válido, hasta 255 caracteres. Se distinguen mayúsculas de minúsculas. | nombre@ejemplo.com |
| **Fecha de Nacimiento** | Sí | Formato **dd/mm/aaaa**. Puede escribirla o elegirla con el icono de calendario. No puede ser futura ni anterior a 1900. | 05/03/1995 |
| **Género** | Sí | **Femenino**, **Masculino** u **Otro**. | Masculino |
| **Rol en el sistema** | Sí | **Barbero** o **Recepcionista**. En un registro nuevo aparece seleccionado **Barbero**. **No se puede cambiar al editar.** | Barbero |
| **Sucursal** | Sí | Sucursales activas a su cargo. Al editar a alguien de una sucursal inactiva, esta aparece marcada como **(inactiva)**. | Sucursal Centro |
| **Turno** | Sí | Cualquiera de los turnos registrados. | Matutino |
| **Contraseña** | Solo para un recepcionista nuevo | Mínimo 6 caracteres. El campo no aparece para barberos ni al editar. | — |

**Reglas sobre nombres, correos y teléfonos**

- **Nombre y apellidos:** con **dos palabras**, el sistema toma la primera como nombre y la segunda como apellido. Con **tres o más**, guarda las **dos últimas como apellidos** y el resto como nombre.
- **Sin duplicados:** dos barberos no pueden compartir correo ni teléfono. Un recepcionista tampoco puede usar los de otra cuenta de usuario, como la de un cliente, otro recepcionista o un gerente.
- **Personal dado de baja:** su correo y teléfono continúan ocupados dentro de las mismas reglas.
- **Correo:** captúrelo **en minúsculas**. Como el sistema distingue mayúsculas, una variante del mismo correo podría aceptarse como si fuera otro, y un recepcionista debe iniciar sesión escribiéndolo tal como se registró.

**Consultar el personal**

1. En el menú, presione **Personal**.
2. Revise la tabla. Al entrar se muestra solo el personal **activo**.

   | Columna | Qué muestra |
   |---|---|
   | **ID** | Posición del registro en la lista (ver [6.1](#61-conceptos-generales)). |
   | **Nombre completo** | Nombre y apellidos. |
   | **Teléfono** y **Correo electrónico** | Datos de contacto. |
   | **Género** | Género registrado. |
   | **Sucursal** | Sucursal asignada. |
   | **Turno** | Turno asignado y su horario. |
   | **Rol** | **Barbero** o **Recepcionista**. |
   | **Estado** | **Activo** o **Inactivo** (dado de baja). |
   | **Acciones** | En el personal activo: editar y dar de baja. |

   La lista agrupa al personal por sucursal. Dentro de cada una aparecen primero los barberos y después los recepcionistas, cada grupo en orden alfabético por nombre.

3. Para localizar a alguien, escriba en la barra de búsqueda parte de su **nombre, teléfono, correo, género, sucursal o turno**.
4. Para ver un solo rol, presione **Rol** y elija **Barberos** o **Recepcionistas**. Con **Todos** se muestran ambos.
5. Para consultar las bajas, presione **Estado** y elija **Inactivos**. En este catálogo no existe una opción para ver activos e inactivos juntos.

Puede combinar la búsqueda con los filtros. Para saber **quiénes trabajan en una sucursal o turno**, escriba su nombre en la búsqueda y revise la columna correspondiente; consulte tanto los activos como los inactivos si necesita la lista completa.

> 📷 **[Apoyo visual pendiente — Figura 6.6-A]** Pantalla *Personal* con los filtros *Rol* y *Estado*, un barbero y un recepcionista.

**Registrar a una persona**

1. Busque a la persona entre los **activos** y los **inactivos**. Si está dada de baja con el mismo rol, no la registre de nuevo: siga el procedimiento *Reactivar a una persona*.
2. Presione **Nuevo Personal**.
3. En la ventana **Registrar nuevo personal**, capture el **Nombre Completo**, el **Teléfono** y el **Correo Electrónico**.
4. Capture la **Fecha de Nacimiento** y elija el **Género**.
5. Elija el **Rol en el sistema**. Revíselo con cuidado, porque después no podrá cambiarlo.
6. Elija la **Sucursal** y el **Turno**.
7. Si registra a un **recepcionista**, capture su **Contraseña**. Puede usar el icono del ojo para revisarla.
8. Presione **Guardar Personal**. Mientras se procesa, el botón muestra *Guardando...*
9. Compruebe el aviso **«Personal registrado correctamente.»** El registro aparece al principio de la lista. Si no lo ve, revise la búsqueda y los filtros.

**Después del registro:**

- Un **barbero** queda disponible para citas nuevas en su sucursal, siempre que esta esté activa. Los horarios dependen de su turno y de las citas que tenga.
- A un **recepcionista**, entréguele de forma segura su correo y contraseña. El sistema no permite consultar la contraseña después.

> 📷 **[Apoyo visual pendiente — Figura 6.6-B]** Ventana *Registrar nuevo personal* con el rol *Recepcionista* y el campo *Contraseña*.

**Editar los datos de una persona**

Solo se puede editar al personal **activo**.

1. Localice a la persona y presione el icono de **lápiz**.
2. En la ventana **Editar personal**, modifique sus datos. El **Rol** aparece bloqueado y la contraseña no se muestra.
3. Presione **Actualizar Personal**.
4. Compruebe el aviso **«Personal actualizado correctamente.»** Si no hizo cambios, la ventana se cierra sin mostrar el aviso.

Si corrige el nombre de un barbero, sus citas, incluidas las anteriores, muestran el nombre nuevo. Si cambia el correo de un recepcionista, deberá iniciar sesión con el nuevo.

**Cambiar la sucursal o el turno**

La reasignación se realiza desde la misma ventana de edición.

| Cambio | Barbero | Recepcionista |
|---|---|---|
| **Sucursal o turno** | No se permite si tiene citas pendientes o en curso. | Se permite sin revisar citas. |

1. Si es un **barbero**, revise y resuelva primero sus citas (ver *Resolver las citas pendientes de un barbero*).
2. Presione el icono de **lápiz**.
3. Elija la nueva **Sucursal**, el nuevo **Turno** o ambos. Solo puede asignar sucursales a su cargo.
4. Presione **Actualizar Personal** y compruebe las columnas **Sucursal** y **Turno**.

> **Importante:** si en una misma edición cambia datos personales y la asignación, el sistema los guarda en dos pasos: **primero los datos personales**. Si la reasignación falla, esos datos **quedan guardados** aunque la ventana siga abierta con un error; presionar **Cancelar** no los revierte.

**Qué cambia al reasignar**

| Persona | Efecto |
|---|---|
| **Barbero que cambia de sucursal** | Se ofrece para citas nuevas en la sucursal nueva y deja de ofrecerse en la anterior. Sus citas anteriores permanecen en la sucursal donde se registraron. |
| **Barbero que cambia de turno** | Los horarios disponibles se calculan con el turno nuevo. |
| **Recepcionista que cambia de sucursal** | Pasa a operar con la información de la sucursal nueva. Si tiene la plataforma abierta, debe recargar la página. |
| **Recepcionista que cambia de turno** | Se actualiza el turno asignado en su registro. |

**Resolver las citas pendientes de un barbero**

Para dar de baja a un barbero o cambiar su sucursal o turno, no debe tener citas **Agendadas, Reagendadas o Iniciadas**.

1. Abra **Citas** (ver [5.2.3](#523-consultar-y-filtrar-citas)). Sin filtros de fecha, la lista muestra de hoy a los próximos 30 días.
2. Revise la columna **Barbero**. La pantalla no permite buscar ni filtrar por barbero, así que recorra todas las páginas. Puede usar los filtros **Sucursal** y **Estado**; revise los tres estados pendientes.
3. Atienda cada cita según su situación:

   | Situación | Qué hacer |
   |---|---|
   | **Cita futura** que debe conservarse | Edítela y elija otro **Barbero** de la misma sucursal. Si no está libre, elija otro horario (ver [5.2.4](#524-editar-o-reprogramar-una-cita)). |
   | **Cita futura** que no se realizará | Cancélela (ver [5.2.5](#525-cancelar-una-cita)). |
   | Cita **Iniciada** | Espere a su hora de término; pasará automáticamente a **Completada**. |

4. Avise a los clientes de los cambios.
5. Regrese a **Personal** y realice la baja o la reasignación sin demora.

> ⚠️ La pantalla *Personal* **no permite pausar las citas nuevas** de un barbero. Mientras resuelve las pendientes, pueden agendarse otras. Haga el cambio cuando haya poca actividad y, si la operación se rechaza, vuelva a revisar la lista de citas.

**Dar de baja a una persona**

La baja **no borra el registro**: la persona queda como **Inactiva** y puede reactivarse.

*Antes de la baja:*

- **Barbero:** resuelva sus citas pendientes.
- **Recepcionista:** confirme que otra persona podrá atender las funciones de recepción de la sucursal. El sistema no revisa si quedan recepcionistas activos.

*Para darla de baja:*

1. Localice a la persona y presione el icono de **bote de basura**.
2. En la ventana **¿Dar de baja al personal?**, verifique el nombre.
3. Presione **Sí, dar de baja**, o **Cancelar** para no hacer cambios.
4. Compruebe el aviso **«Personal dado de baja correctamente.»** El registro deja la lista de activos y aparece con el filtro **Inactivos**, sin acciones disponibles.

**Qué cambia al dar de baja**

| Área | Efecto |
|---|---|
| **Barbero en citas nuevas** | Deja de ofrecerse al agendar. |
| **Citas anteriores del barbero** | Se conservan y siguen mostrando su nombre. |
| **Reportes** | La baja no borra las citas ni los servicios que ya tenía registrados (ver [4.8](#48-generación-de-reportes-administrativos)). |
| **Acceso del recepcionista** | No puede iniciar sesión y el sistema rechaza sus operaciones, aunque ya tuviera una sesión abierta. |
| **Sucursal y turno** | El registro conserva ambos. Un turno asignado a personal dado de baja no puede eliminarse (ver [6.3](#63-turnos)). |
| **Correo y teléfono** | Continúan ocupados. |

> 📷 **[Apoyo visual pendiente — Figura 6.6-C]** Ventana *¿Dar de baja al personal?* y mensaje de rechazo de un barbero con citas pendientes.

**Reactivar a una persona**

La reactivación se inicia desde el botón **Nuevo Personal**, no desde la fila inactiva. El método recomendado **conserva los datos anteriores, incluidas la sucursal y el turno**.

1. Presione **Estado**, elija **Inactivos** y localice a la persona. Anote su **correo** exacto y su **rol**.
2. Presione **Nuevo Personal**.
3. Elija el mismo **Rol en el sistema** y escriba el **Correo Electrónico**.
4. Aparecerá un aviso indicando que el correo está registrado a nombre de esa persona, que está inactiva. Verifique el nombre. No necesita llenar los demás campos.
5. Según el rol:
   - **Barbero:** presione **Sí, reactivar** en el aviso.
   - **Recepcionista:** capture en el aviso una **contraseña nueva** de al menos 6 caracteres y presione **Sí, reactivar**.
6. Mientras se procesa, el botón muestra *Reactivando...* Compruebe el aviso **«*Nombre* fue reactivado correctamente.»**
7. Cambie el filtro a **Activos** y revise la **Sucursal** y el **Turno**. Si deben cambiar, o si la sucursal anterior está inactiva, edite el registro.

> **Importante:** use el botón **Sí, reactivar** que está **dentro del aviso**. Si en su lugar completa el formulario y presiona **Guardar Personal** con ese correo y rol, el sistema también reactiva a la persona, pero **reemplaza sus datos** por los que capturó. En ese caso aparece *Personal registrado correctamente.*; recargue la página para actualizar la lista.

> 📷 **[Apoyo visual pendiente — Figura 6.6-D]** Aviso de reactivación de un barbero y aviso de reactivación de un recepcionista con el campo de contraseña nueva.

**Restablecer la contraseña de un recepcionista**

La plataforma no tiene un campo para cambiar la contraseña de un recepcionista activo. Si la olvidó, el gerente o asistente puede asignarle una nueva así:

1. Confirme la identidad de la persona.
2. **Dé de baja** su registro.
3. **Reactívelo** de inmediato desde **Nuevo Personal** y asigne la contraseña nueva.
4. Verifique su sucursal y turno, y entréguele la contraseña de forma segura.

La persona no podrá usar su cuenta entre la baja y la reactivación.

**Cambiar el rol de una persona**

El rol no se edita. Si una persona pasa de barbero a recepcionista, o al revés:

1. Dé de baja el registro actual. Si es barbero, resuelva primero sus citas.
2. Use **Nuevo Personal** con el otro rol. Si ya tuvo ese rol y está dada de baja, reactive aquel registro; de lo contrario, regístrela.

El registro del rol anterior se conserva como inactivo, y sus citas anteriores no pasan al otro. Recuerde que un recepcionista no puede usar el correo ni el teléfono de otra cuenta de usuario; por ejemplo, de una cuenta de cliente.

**Errores frecuentes y cómo resolverlos**

Consulte también los errores comunes del apartado [6.1](#61-conceptos-generales).

*Al capturar datos:*

| Situación o mensaje | Causa | Qué hacer |
|---|---|---|
| *El nombre es obligatorio.* / *Ingresa nombre y apellido.* | Falta el nombre o el apellido, o alguna parte es demasiado corta. | Capture el nombre completo, respetando las reglas de nombres. |
| *El teléfono es obligatorio.* / *Debe tener 10 dígitos.* | El campo está vacío o tiene un formato incorrecto. | Capture 10 dígitos, sin prefijo de país, paréntesis ni signos como `+`. |
| *El correo es obligatorio.* / *El correo no es válido.* | El campo está vacío o el correo está incompleto. | Use el formato `usuario@dominio.com`. |
| *La fecha de nacimiento es obligatoria.* / *Usa el formato dd/mm/aaaa.* | La fecha falta, está incompleta o no existe. | Capture una fecha real en el formato indicado. |
| *La fecha de nacimiento no puede ser en el futuro.* / *La fecha de nacimiento no es válida.* | La fecha es futura o anterior a 1900. | Corrija el año, mes o día. |
| *Selecciona un género.* / *Selecciona una sucursal.* / *Selecciona un turno.* | Falta elegir una opción. | Selecciónela en la lista correspondiente. |
| *La contraseña es obligatoria.* / *Debe tener al menos 6 caracteres.* | Falta la contraseña del recepcionista o es muy corta. | Capture 6 caracteres o más. |
| *Ingresa una nueva contraseña para reactivar al recepcionista.* / *La contraseña debe tener al menos 6 caracteres.* | La contraseña del aviso de reactivación falta o es muy corta. | Capture una contraseña válida dentro del aviso. |
| *Este correo electrónico ya está registrado.* / *Este teléfono ya está registrado.* | Otro registro usa el dato; puede estar inactivo, en otra sucursal o, para recepcionistas, pertenecer a un cliente. | Compruebe el dato. Si es la misma persona dada de baja, reactívela; de lo contrario, use un dato que no esté ocupado. Si no localiza el registro, solicite apoyo. |

*Al guardar, dar de baja o consultar:*

| Situación o mensaje | Causa | Qué hacer |
|---|---|---|
| *No se puede dar de baja al barbero porque tiene citas pendientes o en curso.* | Tiene citas Agendadas, Reagendadas o Iniciadas. | Resuelva esas citas y vuelva a intentar. |
| *No se puede reasignar al barbero porque tiene citas pendientes o en curso.* | Intentó cambiar su sucursal o turno con citas pendientes. | Resuelva las citas. Revise qué datos personales sí quedaron guardados. |
| *No se pudo actualizar el personal.* al editar un barbero | Entre otras causas, el correo o teléfono puede pertenecer a otro barbero, incluso dado de baja. | Revise ambos datos y la conexión. |
| *No se pudo registrar el personal.* / *No se pudo actualizar el personal.* / *No se pudo eliminar al personal.* / *No se pudo reactivar al personal.* | La operación falló. | Revise los datos y la conexión. Antes de repetir un alta, recargue la página para comprobar si se guardó. |
| *Este integrante está dado de baja…* | El registro se dio de baja mientras se editaba. | Cierre la ventana, recargue la página y, si corresponde, reactívelo. |
| *No encontramos al integrante del personal.* | El registro ya no está disponible. | Recargue la página. |
| *La sucursal seleccionada no existe.* / *El turno seleccionado no existe.* | El dato elegido ya no está disponible. | Recargue la página y elija otro. |
| *No tienes permiso para realizar esta acción.* | La cuenta o la sucursal no permiten la operación. | Verifique que la sucursal esté a su cargo o solicite apoyo. |
| *No se pudo cargar el personal. Intenta de nuevo.* | No se pudo consultar la información. | Verifique su conexión y presione **Reintentar**. |
| Falta todo el personal de una sucursal. | Puede haber fallado la consulta de esa sucursal, o esta no está a su cargo. | Recargue la página y revise la sucursal en **Gestión › Sucursales**. |
| No aparece el aviso de reactivación. | El rol o el correo no coinciden, o la persona no figura entre las bajas de sus sucursales. | Compare el rol y el correo con el registro inactivo. Si no lo encuentra, solicite apoyo antes de registrarlo. |
| No aparece el lápiz ni el bote de basura. | La persona está dada de baja. | Reactívela desde **Nuevo Personal**. |
| Un barbero no aparece al agendar. | Entre otras causas, está dado de baja, pertenece a otra sucursal o no tiene horarios libres. | Revise su estado, sucursal, turno y citas. Recuerde que los domingos no hay atención. |
| Un recepcionista no puede iniciar sesión. | Está dado de baja o escribe mal su correo o contraseña. | Revise su estado y la forma exacta del correo. Si olvidó la contraseña, restablézcala. |

**Recomendaciones de uso**

- **Revise el rol antes de guardar**, porque corregirlo requiere dar de baja y registrar de nuevo.
- **Use un correo y teléfono distintos para cada persona**; no registre datos genéricos ni compartidos.
- **Dé de baja con oportunidad** a los recepcionistas que ya no trabajen en la barbería, para retirar su acceso.
- **No dé de baja a un barbero por una ausencia temporal sin revisar sus citas** y el impacto en la agenda.
- **Planifique las reasignaciones de barberos** para tener tiempo de resolver sus citas y avisar a los clientes.
- **Cambie la sucursal y el turno por separado de los datos personales** cuando sea posible; así es más fácil saber qué se guardó si ocurre un error.
- **Reactive en lugar de registrar de nuevo** a quien regresa con el mismo rol.
- **Comparta las contraseñas solo con su titular** y por un medio seguro.

### 6.7 Clientes

**Disponible para:** Gerente/Asistente · Recepcionista (crear, consultar, actualizar y eliminar)

Este apartado describe lo propio del catálogo de clientes. El funcionamiento general de las pantallas (búsqueda, paginación, formularios y confirmaciones) se explica en el apartado [6.1](#61-conceptos-generales).

**Para qué sirve**

El catálogo reúne a los **clientes registrados**, es decir, quienes tienen una cuenta en la plataforma, ya sea porque se registraron por su cuenta (ver [3.2](#32-registro-de-un-cliente-nuevo)) o porque los registró el personal. Una cuenta permite al cliente:

- Iniciar sesión y consultar sus citas.
- Acumular avance en el **programa de fidelidad** (ver [4.7](#47-programa-de-fidelidad)).
- Obtener **recomendaciones de corte** (ver [4.6](#46-recomendación-personalizada-de-cortes)).
- Recibir **recordatorios**, si vincula Telegram (ver [4.4](#44-recordatorios-automáticos)).

Los **visitantes**, atendidos sin cuenta, **no aparecen** en este catálogo. No es obligatorio registrar a alguien para agendarle una cita (ver [5.2.2](#522-agendar-una-cita-personal)).

**Quién accede**

| Perfil | Ruta en el menú | Qué puede hacer |
|---|---|---|
| **Gerente / Asistente** | **Clientes** | Consultar, registrar, editar y eliminar clientes. |
| **Recepcionista** | **Clientes** | Consultar, registrar, editar y eliminar clientes. |

> **Importante:** el catálogo es **único para toda la barbería**. Ambos perfiles ven a todos los clientes y pueden editarlos o eliminarlos, sin importar en qué sucursal se atiendan. Los cambios se reflejan en todas las sucursales.

**Campos y reglas**

| Campo en el formulario | ¿Obligatorio? | Reglas | Ejemplo |
|---|---|---|---|
| **Nombre Completo** | Sí | Al menos un nombre y un apellido. El nombre y los apellidos deben tener cada uno 2 caracteres o más, hasta 100. | Carlos Mendoza |
| **Teléfono** | Sí | 10 dígitos. Puede separarlos con espacios o guiones. | 667 123 4567 |
| **Correo Electrónico** | Sí | Formato válido, hasta 255 caracteres. Se distinguen mayúsculas de minúsculas. | nombre@ejemplo.com |
| **Fecha de Nacimiento** | Sí | Formato **dd/mm/aaaa**. Puede escribirla o elegirla con el icono de calendario. No puede ser futura ni anterior a 1900. | 05/03/1995 |
| **Género** | Sí | **Femenino**, **Masculino** u **Otro**. | Masculino |
| **Contraseña** | Solo al registrar | Mínimo 6 caracteres. El campo no aparece al editar. | — |

**Reglas sobre los datos de la cuenta**

- **Nombre y apellidos:** al capturar un nombre de **dos palabras**, el sistema toma la primera como nombre y la segunda como apellido. Con **tres o más**, guarda las **dos últimas como apellidos**. Al editar, si no modifica el nombre, la separación anterior se conserva.
- **Sin duplicados:** el correo y el teléfono no pueden pertenecer a otra cuenta de usuario, ya sea de un cliente, un recepcionista o un gerente. Los barberos no tienen cuenta y se controlan por separado.
- **Correo:** captúrelo **en minúsculas**. El cliente debe iniciar sesión escribiéndolo tal como quedó registrado.
- **Registro del propio cliente:** en ese formulario el teléfono es opcional y **no se pregunta el género**; la cuenta se crea con **Masculino**. El cliente o el personal pueden corregirlo después.

**Consultar clientes**

1. En el menú, presione **Clientes**.
2. Revise la tabla. Los clientes registrados **más recientemente** aparecen primero.

   | Columna | Qué muestra |
   |---|---|
   | **ID** | Posición del registro en la lista (ver [6.1](#61-conceptos-generales)). |
   | **Nombre completo** | Nombre y apellidos. |
   | **Teléfono** | Teléfono de contacto. Un guion (—) indica que no tiene. |
   | **Correo electrónico** | Correo de la cuenta. |
   | **Género** | Género registrado. |
   | **Servicios** | Avance en el programa de fidelidad. Aunque la columna se llama *Servicios*, cuenta **citas completadas**. |
   | **Acciones** | Editar y eliminar. |

3. Para localizar a alguien, escriba en la barra de búsqueda parte de su **nombre, teléfono, correo o género**.

En este catálogo no hay filtros ni estado *Inactivo*.

**Cómo leer la columna Servicios**

| Lo que muestra | Significado |
|---|---|
| Un avance, como **4/6**, con una barra | El cliente lleva 4 citas completadas de las 6 necesarias para la recompensa. El primer número puede ser mayor que 6 si acumuló avance adicional. |
| **Próxima cita con servicio gratis** | La siguiente cita que se agende incluirá la recompensa. |
| **Recompensa agendada** | Ya tiene una cita pendiente o en curso con servicio gratis. |
| Solo un número | No está disponible el detalle del avance. Recargue la página. |

El avance se actualiza automáticamente según el resultado de las citas. **No se puede modificar** desde esta pantalla. La información que se muestra al agendar es la que permite saber si esa cita incluirá un servicio gratis.

> 📷 **[Apoyo visual pendiente — Figura 6.7-A]** Pantalla *Clientes* con la barra de búsqueda y la columna *Servicios* con distintos estados de avance.

**Registrar un cliente**

1. **Busque primero** al cliente por correo, teléfono y nombre. Si ya existe, no cree otra cuenta.
2. Presione **Nuevo Cliente**.
3. En la ventana **Registrar nuevo cliente**, capture el **Nombre Completo**, el **Teléfono** y el **Correo Electrónico**. Confirme el correo con el cliente.
4. Capture la **Fecha de Nacimiento** y elija el **Género**.
5. Capture una **Contraseña**. Puede usar el icono del ojo para revisarla.
6. Presione **Guardar Cliente**. Mientras se procesa, el botón muestra *Guardando...*
7. Compruebe el aviso **«Cliente registrado correctamente.»** El cliente aparece al principio de la lista.
8. Entregue sus datos de acceso de forma segura y recomiéndele **cambiar la contraseña** en **Mi perfil** (ver [5.5](#55-mi-perfil)).

El cliente ya puede iniciar sesión y puede ser seleccionado como **cliente registrado** al agendar.

> 📷 **[Apoyo visual pendiente — Figura 6.7-B]** Ventana *Registrar nuevo cliente* con los campos completos y la contraseña oculta.

**Buscar al cliente al agendar**

La búsqueda de la pantalla para agendar funciona de forma distinta a la del catálogo:

| Aspecto | Catálogo *Clientes* | Pantalla para agendar |
|---|---|---|
| **Datos que busca** | Nombre, teléfono, correo o género. | Nombre, apellido o correo. |
| **Acentos** | No importan. | Sí importan: escríbalos como se registraron. |
| **Resultados** | Todas las coincidencias, en páginas. | Hasta 20; si no aparece el cliente, escriba más datos. |

**Editar un cliente**

1. Localice al cliente y presione el icono de **lápiz**.
2. En la ventana **Editar cliente**, modifique solo los datos necesarios.
3. Si el cliente no tenía teléfono, el campo muestra un guion (—). **Bórrelo y capture un teléfono de 10 dígitos.**
4. Presione **Actualizar Cliente**.
5. Compruebe el aviso **«Cliente actualizado correctamente.»**

Para guardar **cualquier cambio**, el formulario exige un teléfono de 10 dígitos, aunque el cliente se haya registrado sin él o con un número incompleto. Solicite el dato; no capture un número inventado.

| Dato modificado | Qué debe considerar |
|---|---|
| **Correo electrónico** | El cliente deberá iniciar sesión con el correo nuevo. Verifique que esté bien escrito. |
| **Nombre** | El personal ve el nombre actualizado en las citas ligadas a la cuenta. |
| **Fecha de nacimiento o género** | Las siguientes recomendaciones de corte consideran los datos actualizados (ver [5.3](#53-obtener-una-recomendación-de-corte)). |

**Contraseña olvidada:** el personal **no puede cambiar la contraseña** desde esta pantalla. Canalice al cliente según el apartado [3.6](#36-recuperación-de-contraseña). **No elimine la cuenta para registrarla de nuevo**, porque se perderían de forma definitiva su avance de fidelidad y los demás datos que se indican en *Qué cambia al eliminar un cliente*.

**Eliminar un cliente**

> ⚠️ En este catálogo la eliminación es **definitiva**. **No se puede deshacer** y no existe la reactivación.

**Qué requiere**

El cliente no debe tener citas **Agendadas, Reagendadas o Iniciadas** en **ninguna sucursal**.

*Antes de eliminar:*

1. Confirme la identidad del cliente y que realmente solicita o corresponde eliminar la cuenta. Si el problema es un dato incorrecto, **edítelo**.
2. En **Citas**, busque por su nombre o correo (ver [5.2.3](#523-consultar-y-filtrar-citas)). Sin filtros de fecha, la lista muestra de hoy a los próximos 30 días.
3. Revise si tiene citas pendientes o en curso. Cancele las citas futuras que no se realizarán, de acuerdo con el cliente; si está en curso, espere a que concluya.
4. Recuerde que el recepcionista solo ve las citas de su sucursal, y el gerente o asistente, las de las sucursales a su cargo. Puede haber citas en una sucursal que usted no consulta.
5. Informe al cliente lo que perderá.

*Para eliminar:*

1. En **Clientes**, localice la cuenta y presione el icono de **bote de basura**.
2. En la ventana **¿Eliminar cliente permanentemente?**, verifique el nombre. Antes de abrirla, confirme también el correo en la tabla.
3. Presione **Sí, eliminar cuenta**, o **Cancelar** para no hacer cambios.
4. Compruebe el aviso **«Cliente eliminado correctamente.»** El registro desaparece de la lista.

La ventana del personal **no pide escribir una palabra de confirmación**: al presionar el botón se solicita la eliminación.

> 📷 **[Apoyo visual pendiente — Figura 6.7-C]** Ventana *¿Eliminar cliente permanentemente?* del personal.

**Qué cambia al eliminar un cliente**

| Área | Efecto |
|---|---|
| **Acceso** | Se eliminan su cuenta y datos de perfil. Ya no puede iniciar sesión ni operar con esa cuenta. |
| **Programa de fidelidad** | Pierde su avance y las recompensas que no haya utilizado. |
| **Recomendaciones de corte** | Se eliminan su foto de perfil y el historial de recomendaciones. |
| **Recordatorios** | Se pierde la vinculación con Telegram. |
| **Citas anteriores** | La barbería conserva sus registros. En las pantallas de citas, el personal los ve como **«Cliente»** con la etiqueta **Visitante**, sin el nombre ni el correo anteriores. |
| **Correo y teléfono** | Pueden utilizarse para una cuenta nueva. La cuenta nueva no recupera lo anterior. |

**Errores frecuentes y cómo resolverlos**

Consulte también los errores comunes del apartado [6.1](#61-conceptos-generales).

| Situación o mensaje | Causa | Qué hacer |
|---|---|---|
| *El nombre es obligatorio.* / *Ingresa nombre y apellido.* | Falta el nombre o el apellido, o alguna parte es demasiado corta. | Capture el nombre completo respetando las reglas. |
| *El teléfono es obligatorio.* / *Debe tener 10 dígitos.* | El campo está vacío, incompleto o todavía contiene un guion de relleno. | Borre el contenido y capture 10 dígitos, sin prefijo de país ni paréntesis. |
| *El correo es obligatorio.* / *El correo no es válido.* | Falta el correo o está incompleto. | Use el formato `usuario@dominio.com`. |
| *La fecha de nacimiento es obligatoria.* / *Usa el formato dd/mm/aaaa.* | La fecha falta, está incompleta o no existe. | Capture una fecha real en el formato indicado. |
| *La fecha de nacimiento no puede ser en el futuro.* / *La fecha de nacimiento no es válida.* | La fecha es futura o anterior a 1900. | Corrija la fecha. |
| *Selecciona un género.* | No se eligió una opción. | Elija el género. |
| *La contraseña es obligatoria.* / *Debe tener al menos 6 caracteres.* | Falta la contraseña o es muy corta. | Capture 6 caracteres o más. |
| *Este correo electrónico ya está registrado.* / *Este teléfono ya está registrado.* | Otra cuenta usa el dato. Si no aparece en *Clientes*, puede ser una cuenta de personal. | Compruebe el dato y busque la cuenta. No elimine otra cuenta para liberarlo; si no la identifica, solicite apoyo. |
| *No encontramos al cliente.* | La cuenta ya no está disponible. | Recargue la página. |
| *No tienes permiso para realizar esta acción.* | La cuenta con la que inició sesión no permite la operación. | Revise la sesión y solicite apoyo. |
| *No se pudo conectar con el servidor. Intenta de nuevo.* | No hay respuesta del servidor. | Revise su conexión. Antes de repetir un alta, recargue y compruebe que no se haya creado. |
| *No se pudieron cargar los clientes. Intenta de nuevo.* | No se pudo consultar la lista. | Presione **Reintentar**. |
| *No se pudo registrar el cliente.* / *No se pudo actualizar el cliente.* | La operación falló. | Revise los datos y la conexión, y vuelva a intentar. |
| *No se pudo eliminar al cliente.* | La causa más común es una cita pendiente o en curso, posiblemente en otra sucursal. | Revise sus citas y consulte a las demás sucursales. Si no tiene ninguna, intente más tarde o solicite apoyo. |
| *Aún no hay clientes registrados.* | El catálogo no contiene cuentas de cliente. | Registre al primer cliente. |
| *No se encontraron clientes con esa búsqueda.* | Ningún registro coincide. | Pruebe con otro dato. Puede tratarse de un visitante sin cuenta. |

**Recomendaciones de uso**

- **Una persona, una cuenta:** busque antes de registrar. Dos cuentas separan el historial y el avance de fidelidad.
- **Confirme el correo y el teléfono** con el cliente antes de guardar.
- **Elija "cliente registrado" al agendar** para quien tenga cuenta; una cita como visitante no suma avance ni aparece en su historial.
- **Verifique la identidad** antes de cambiar el correo, porque es un dato de acceso.
- **Elimine solo cuando sea necesario**; confirme antes las consecuencias con el cliente.
- **Proteja los datos personales:** no los comparta ni los deje visibles para otros clientes en la recepción.
- **No comparta contraseñas** en lugares visibles y pida al cliente que cambie la que le proporcionó el personal.

### 6.8 Categorías de insumos

**Disponible para:** Gerente/Asistente · Recepcionista (crear, consultar, actualizar y eliminar)

Este apartado describe lo propio del catálogo de categorías de insumos. El funcionamiento general de las pantallas (búsqueda, paginación, formularios y confirmaciones) se explica en el apartado [6.1](#61-conceptos-generales).

> **Nota:** en la plataforma, este catálogo se llama **Categorías de suministros**. No lo confunda con *Categorías de servicios* (ver [6.4](#64-categorías-de-servicios)), que clasifica los servicios que se ofrecen a los clientes.

**Para qué sirve**

Una **categoría de insumos** agrupa productos o materiales de trabajo relacionados, como las herramientas, los productos para el cabello o los desechables. **Cada insumo pertenece a una sola categoría** y una categoría puede tener varios insumos.

Las categorías permiten:

- **Organizar el catálogo** de insumos.
- **Filtrar por categoría** en la pantalla *Suministros* (ver [6.9](#69-insumos)).
- **Localizar insumos** al escribir el nombre de la categoría en la búsqueda de esa pantalla.

Debe existir al menos una categoría para poder registrar un insumo.

**Quién accede**

| Perfil | Ruta en el menú | Qué puede hacer |
|---|---|---|
| **Gerente / Asistente** | **Inventario › Categorías de suministros** | Consultar, crear, editar y eliminar categorías. |
| **Recepcionista** | **Inventario › Categorías de suministros** | Consultar, crear, editar y eliminar categorías. |

Los dos perfiles usan la misma pantalla y tienen las mismas opciones.

> **Importante:** las categorías son **compartidas por todas las sucursales**. Los cambios que haga, incluso si es recepcionista, afectan a **toda la barbería**.

**Campos y reglas**

| Campo en el formulario | ¿Obligatorio? | Reglas | Ejemplo |
|---|---|---|---|
| **Nombre** | Sí | Hasta 100 caracteres. No puede coincidir con el de otra categoría. No se distinguen mayúsculas de minúsculas, pero **los acentos sí**. | Herramientas |
| **Descripción** | No | Texto que explica qué insumos agrupa la categoría. | Equipo reutilizable de corte |

Las categorías de insumos **no tienen estado**: no existen categorías activas o inactivas.

> **Importante:** para el sistema, *Químicos* y *Quimicos* son nombres distintos y permite registrar ambos. La barra de búsqueda, en cambio, no distingue acentos; úsela antes de crear una categoría para detectar nombres parecidos.

**Consultar categorías**

1. Abra **Inventario** y presione **Categorías de suministros**.
2. Revise la tabla. Al cargar la pantalla, las categorías aparecen ordenadas por **nombre**.

   | Columna | Qué muestra |
   |---|---|
   | **ID** | Posición del registro en la lista (ver [6.1](#61-conceptos-generales)). |
   | **Nombre** | Nombre de la categoría. |
   | **Descripción** | Descripción capturada. Si es larga, aparece recortada; en una computadora, coloque el cursor sobre ella para verla completa. Un guion (—) indica que no tiene descripción. |
   | **Acciones** | Iconos para editar y eliminar. |

3. Para localizar una categoría, escriba en la barra de búsqueda parte de su **nombre** o **descripción**. Esta pantalla no tiene filtros.

La tabla **no indica cuántos insumos tiene cada categoría**. Para saber cuáles son, abra **Suministros**, presione el filtro **Categoría** y elíjala (ver [6.9](#69-insumos)). La lista muestra **solo los insumos de sus sucursales**: la sucursal donde trabaja, si es recepcionista, o las sucursales a su cargo, si es gerente o asistente.

> 📷 **[Apoyo visual pendiente — Figura 6.8-A]** Pantalla *Categorías de suministros* con la búsqueda, el botón *Nueva Categoría* y la columna *Acciones*.

**Registrar una categoría**

1. Busque el nombre para confirmar que no exista, también escrito de otra forma (por ejemplo, sin acentos, en singular o en plural).
2. Presione **Nueva Categoría**.
3. En la ventana **Registrar nueva categoría**, capture el **Nombre**.
4. Si lo desea, capture la **Descripción**.
5. Presione **Guardar Categoría**. Mientras se procesa, el botón muestra *Guardando...*
6. Compruebe el aviso **«Categoría registrada correctamente.»** La categoría aparece al principio de la lista; al volver a cargar la pantalla ocupa su lugar en el orden por nombre.

La categoría ya puede asignarse a los insumos desde **Suministros** (ver [6.9](#69-insumos)). Si tenía esa pantalla abierta en otra pestaña o equipo, recárguela para que aparezca.

> 📷 **[Apoyo visual pendiente — Figura 6.8-B]** Ventana *Registrar nueva categoría* con los campos completos.

**Editar una categoría**

1. Localice la categoría y presione el icono de **lápiz**.
2. En la ventana **Editar categoría**, modifique el nombre o la descripción. Para quitar la descripción, deje el campo vacío.
3. Presione **Actualizar Categoría**.
4. Compruebe el aviso **«Categoría actualizada correctamente.»**

Los insumos **siguen asignados a la categoría** y, al cargar de nuevo *Suministros*, se muestran con el nombre nuevo. El cambio aplica a los insumos de **todas las sucursales**.

**Eliminar una categoría**

> ⚠️ La eliminación de una categoría es **definitiva**: no queda como inactiva ni puede reactivarse. Para recuperarla, tendrá que registrarla de nuevo.

Una categoría **solo puede eliminarse si no tiene ningún insumo asignado, en ninguna sucursal**.

*Para liberar una categoría:*

1. En **Suministros**, filtre por la categoría. Compruebe que la búsqueda esté vacía y que el filtro **Sucursal** esté en **Todas**.
2. Revise la columna **Sucursal** de cada insumo. Si muestra un guion (—), consulte la nota que aparece después de estos pasos antes de editarlo.
3. Para conservar un insumo, presione el icono de **lápiz**, cambie **solo** la **Categoría** y presione **Actualizar Suministro**. Si todavía no existe la categoría de destino, regístrela primero.
4. Elimine un insumo únicamente si ya no debe estar en el catálogo. **No lo elimine solo para borrar la categoría**: la eliminación es definitiva e incluye sus existencias y movimientos registrados (ver [6.9](#69-insumos)).
5. Si ya no ve insumos en la categoría, pero el sistema aún impide eliminarla, quedan insumos en **sucursales que usted no consulta**. Pida al personal de esas sucursales o a sus gerentes que los revisen.

> **Nota sobre sucursales inactivas:** un guion en la columna **Sucursal** puede indicar que la sucursal del insumo está inactiva. En ese caso, no se puede editar el insumo sin trasladarlo a otra sucursal. **No elija otra sucursal solo para poder guardar**. Siga las indicaciones de *Insumos de una sucursal inactiva* en el apartado [6.9](#69-insumos).

*Para eliminarla:*

1. En **Categorías de suministros**, localice la categoría y presione el icono de **bote de basura**.
2. En la ventana **¿Eliminar categoría permanentemente?**, verifique el nombre.
3. Presione **Sí, eliminar**, o **Cancelar** para no hacer cambios.
4. Compruebe el aviso **«Categoría eliminada correctamente.»** La categoría desaparece de la tabla.

La ventana de confirmación se abre aunque la categoría tenga insumos. En ese caso, al confirmar, **permanece abierta**, muestra el motivo del rechazo y **no se elimina nada**. Presione **Cancelar** y siga los pasos de *Para liberar una categoría*.

> 📷 **[Apoyo visual pendiente — Figura 6.8-C]** Ventana *¿Eliminar categoría permanentemente?* con el mensaje que indica que la categoría tiene suministros asignados.

**Qué cambia al eliminar una categoría**

| Área | Efecto |
|---|---|
| **Catálogo de categorías** | El registro se borra de forma definitiva para todas las sucursales. |
| **Insumos** | No se modifican, porque solo se puede eliminar una categoría que no tenga ninguno. |
| **Filtros y formularios de Suministros** | La categoría deja de ofrecerse. En las pantallas que ya estaban abiertas, desaparece al recargarlas. |
| **Nombre** | Queda disponible para una categoría nueva. |

**Errores frecuentes y cómo resolverlos**

Consulte también los errores comunes del apartado [6.1](#61-conceptos-generales).

| Situación o mensaje | Causa | Qué hacer |
|---|---|---|
| *El nombre es obligatorio.* | El nombre está vacío o solo tiene espacios. | Capture el nombre de la categoría. |
| *Máximo 100 caracteres.* | El nombre excede el límite. | Abrevie el nombre y use la descripción para el detalle. |
| *Ya existe una categoría con ese nombre.* | Otra categoría usa el nombre, quizá registrada por personal de otra sucursal. | Búsquela y úsela, o capture un nombre distinto. Si no la ve en la lista, recargue la página. |
| *No se puede eliminar la categoría porque tiene suministros asignados. Reasígnalos o elimínalos primero.* | Al menos un insumo, de cualquier sucursal, usa la categoría. | Siga los pasos de *Para liberar una categoría*. |
| *Suministros* no muestra insumos de la categoría, pero no se puede eliminar. | Los insumos pertenecen a sucursales que usted no consulta. | Coordínese con el personal o los gerentes de las demás sucursales. Si nadie los localiza, solicite apoyo. |
| *La categoría ya no existe. Actualiza la lista.* | El registro ya no está disponible; es posible que otra persona lo haya eliminado. | Recargue la página. |
| *No tienes permiso para administrar las categorías.* | La cuenta no permite la operación. | Verifique la sesión y solicite apoyo. |
| *No se pudo conectar con el servidor. Revisa tu conexión e intenta de nuevo.* | No hay respuesta del servidor. | Revise su conexión. Antes de repetir un alta, recargue y compruebe que no se haya creado. |
| *No se pudieron cargar las categorías. Intenta de nuevo.* | No se pudo consultar la lista. | Presione **Reintentar**. |
| *No se pudo registrar la categoría.* / *No se pudo actualizar la categoría.* / *No se pudo eliminar la categoría.* | La operación falló. | Revise los datos y su conexión, y vuelva a intentar. |
| *Aún no hay categorías registradas.* | El catálogo está vacío. | Registre la primera categoría. |
| *No se encontraron categorías con esos criterios.* | Ningún registro coincide con la búsqueda. | Pruebe con otra palabra o borre la búsqueda. |
| La categoría no aparece en *Suministros*. | Esa pantalla se cargó antes de que se registrara la categoría. | Recargue la página. |

**Recomendaciones de uso**

- **Acuerde una lista común** de categorías entre las sucursales, porque todas la comparten.
- **Use pocas categorías y bien diferenciadas**, de modo que cada insumo tenga una ubicación evidente.
- **Mantenga un mismo estilo en los nombres** (acentos, singular o plural) para evitar categorías casi iguales.
- **No incluya marcas, cantidades ni nombres de sucursales** en el nombre; la categoría debe servir para varios insumos de cualquier sucursal.
- **Renombre para corregir o aclarar**, no para convertir una categoría en otra distinta: todos sus insumos conservarían la asignación.
- **Avise a las demás sucursales** antes de renombrar o eliminar una categoría.
- **Reasigne los insumos en lugar de eliminarlos** cuando quiera retirar una categoría.

### 6.9 Insumos

**Disponible para:** Gerente/Asistente · Recepcionista (crear, consultar, actualizar y eliminar)

Este apartado describe lo propio del catálogo de insumos. El funcionamiento general de las pantallas (búsqueda, filtros, paginación, formularios y confirmaciones) se explica en el apartado [6.1](#61-conceptos-generales).

> **Nota:** en la plataforma, este catálogo se llama **Suministros** y cada insumo aparece como un **suministro**.

**Para qué sirve**

Un **insumo** es un producto o material que la barbería usa para prestar sus servicios, como tijeras, shampoo o navajas desechables. No se vende a los clientes ni se agrega a sus citas.

El catálogo registra **qué insumos maneja cada sucursal**, con su categoría, unidad de medida y datos de identificación.

> **Importante:** el catálogo **no registra cuántas unidades hay**. Actualmente la plataforma no permite capturar ni consultar existencias, niveles mínimos, costos, entradas o salidas (ver [4.9](#49-funcionalidades-en-desarrollo)).

**Quién accede**

| Perfil | Ruta en el menú | Insumos que puede consultar y administrar |
|---|---|---|
| **Gerente / Asistente** | **Inventario › Suministros** | Los de **las sucursales a su cargo**. |
| **Recepcionista** | **Inventario › Suministros** | Los de **la sucursal donde trabaja**. |

Dentro de ese alcance, los dos perfiles pueden consultar, crear, editar y eliminar insumos.

Cada insumo **pertenece a una sola sucursal**. Si un mismo producto se usa en varias, se registra una vez en cada una. Las [categorías](#68-categorías-de-insumos), en cambio, son compartidas por todas.

**Antes de registrar un insumo**

Compruebe que:

- La **sucursal** esté activa y sea una de las que le corresponden (ver [6.2](#62-sucursales)).
- La **categoría** ya exista (ver [6.8](#68-categorías-de-insumos)).

**Campos y reglas**

| Campo en el formulario | ¿Obligatorio? | Reglas | Ejemplo |
|---|---|---|---|
| **Nombre** | Sí | Hasta 150 caracteres. No puede repetirse **en la misma sucursal**. No se distinguen mayúsculas de minúsculas, pero los acentos sí. | Shampoo para barba 500 ml |
| **Sucursal** | Sí | Sucursal a la que pertenece el insumo. | Sucursal Centro |
| **Categoría** | Sí | Una categoría registrada. | Productos para el cabello |
| **Unidad de medida** | Sí | Texto libre de hasta 30 caracteres que indica en qué unidad se maneja el insumo. | botella |
| **SKU** | No | Clave para identificar el producto. Hasta 50 caracteres. Si la captura, no puede repetirse **en la misma sucursal**. Aquí **sí** se distinguen mayúsculas de minúsculas. | SHM-500 |
| **Descripción** | No | Texto con detalles del insumo, como la presentación o el uso. | Para uso en lavado de barba |

- Distintas sucursales **pueden repetir** el mismo nombre y el mismo SKU.
- Los insumos **no tienen estado**: no existen insumos activos o inactivos.

> **Importante:** el sistema permite registrar *Alcohol isopropilico* y *Alcohol isopropílico* como insumos distintos, y también los SKU *shm-500* y *SHM-500*. Busque antes de crear y escriba las claves siempre de la misma forma.

**Consultar insumos**

1. Abra **Inventario** y presione **Suministros**.
2. Revise la tabla. Al cargar la pantalla, los insumos aparecen ordenados por **nombre**.

   | Columna | Qué muestra |
   |---|---|
   | **ID** | Posición del registro en la lista (ver [6.1](#61-conceptos-generales)). |
   | **Nombre** | Nombre del insumo y, debajo, su descripción, si tiene. Si la descripción es larga, aparece recortada; en una computadora, coloque el cursor sobre ella para verla completa. |
   | **SKU** | Clave capturada. Un guion (—) indica que no tiene. |
   | **Categoría** | Categoría del insumo. |
   | **Sucursal** | Sucursal a la que pertenece. Un guion (—) puede indicar que está inactiva (ver *Insumos de una sucursal inactiva*). |
   | **Unidad** | Unidad de medida. |
   | **Acciones** | Iconos para editar y eliminar. |

3. Para localizar un insumo, escriba en la barra de búsqueda parte de su **nombre**, **SKU**, **descripción**, **categoría** o **sucursal**.
4. Para limitar la lista, use los filtros **Sucursal** y **Categoría**. Puede combinarlos entre sí y con la búsqueda. Para quitar un filtro, elija **Todas**.

El filtro **Sucursal** ofrece las sucursales activas de la barbería, **incluidas las que no le corresponden**. Si elige una de ellas, la tabla muestra *No se encontraron suministros con esos criterios.* Esto no significa que esa sucursal no tenga insumos, sino que usted no puede consultarlos.

> 📷 **[Apoyo visual pendiente — Figura 6.9-A]** Pantalla *Suministros* con la búsqueda, los filtros *Sucursal* y *Categoría*, el botón *Nuevo Suministro* y la tabla.

**Registrar un insumo**

1. Busque el nombre y el SKU para confirmar que el insumo no esté registrado en la sucursal.
2. Presione **Nuevo Suministro**.
3. En la ventana **Registrar nuevo suministro**, capture el **Nombre**.
4. Elija la **Sucursal**. No se selecciona automáticamente, aunque tenga un filtro activo. Si es recepcionista, elija la sucursal donde trabaja.
5. Elija la **Categoría**.
6. Capture la **Unidad de medida**.
7. Si lo desea, capture el **SKU** y la **Descripción**.
8. Presione **Guardar Suministro**. Mientras se procesa, el botón muestra *Guardando...*
9. Compruebe el aviso **«Suministro registrado correctamente.»** El insumo aparece al principio de la lista; al volver a cargar la pantalla ocupa su lugar en el orden por nombre.

La lista **Sucursal** del formulario también muestra sucursales que no le corresponden. Si elige una, el sistema rechaza el registro y no guarda nada.

> 📷 **[Apoyo visual pendiente — Figura 6.9-B]** Ventana *Registrar nuevo suministro* con los campos completos.

**Editar un insumo**

1. Localice el insumo y verifique su **sucursal**.
2. Presione el icono de **lápiz**.
3. En la ventana **Editar suministro**, modifique solo lo necesario. Para quitar el SKU o la descripción, deje el campo vacío.
4. Presione **Actualizar Suministro**.
5. Compruebe el aviso **«Suministro actualizado correctamente.»**

**Cambiar la sucursal de un insumo**

Si cambia el campo **Sucursal**, el registro **se traslada**: deja de pertenecer a la sucursal anterior. No se crea una copia.

- El gerente o asistente puede trasladar un insumo **solo entre sucursales a su cargo**. El recepcionista no puede enviarlo a otra sucursal.
- El nombre y el SKU no deben estar en uso en la sucursal de destino.
- Para que **ambas** sucursales tengan el producto, no cambie la sucursal: registre un insumo nuevo en la que falta.

**Insumos de una sucursal inactiva**

Las listas **Sucursal** del filtro y del formulario no incluyen sucursales inactivas. Los insumos de esas sucursales se conservan, pero:

- En la columna **Sucursal** muestran un guion (—), y no es posible filtrarlos ni buscarlos por el nombre de la sucursal.
- No se pueden registrar insumos nuevos en esa sucursal.
- Al editarlos, el campo **Sucursal** aparece **sin selección**. Si intenta guardar así, se muestra *Selecciona una sucursal.* Por lo tanto, **no se pueden editar sin trasladarlos** a otra sucursal.

> ⚠️ **No elija otra sucursal solo para poder guardar**, porque el insumo se trasladaría a ella.

Para corregir uno de estos insumos y mantenerlo en su sucursal:

1. Consulte con el gerente o asistente a cargo si la sucursal puede **reactivarse temporalmente**. Mientras esté activa, vuelve a estar disponible en la plataforma y podría recibir citas.
2. Si procede, el gerente o asistente la reactiva (ver [6.2](#62-sucursales)).
3. Recargue la pantalla *Suministros* y edite el insumo.
4. El gerente o asistente vuelve a desactivar la sucursal y revisa que no se le hayan agendado citas mientras estuvo activa.

Si el insumo ya no debe conservarse, puede eliminarlo sin reactivar la sucursal.

**Eliminar un insumo**

> ⚠️ La eliminación de un insumo es **definitiva**: no queda como inactivo, no puede reactivarse y **no se puede deshacer**. También se eliminan las existencias y los movimientos que el sistema tenga asociados a él.

Elimine un insumo cuando se haya registrado por error o la sucursal ya no deba tenerlo en su catálogo. Que se haya agotado **no es motivo para eliminarlo**.

1. Localice el insumo. En la tabla, verifique su **nombre**, **sucursal** y **SKU**.
2. Presione el icono de **bote de basura**.
3. En la ventana **¿Eliminar suministro permanentemente?**, verifique el nombre. La ventana **no muestra la sucursal ni el SKU**; si hay nombres repetidos y tiene dudas, presione **Cancelar** y revise la tabla.
4. Presione **Sí, eliminar**, o **Cancelar** para no hacer cambios.
5. Compruebe el aviso **«Suministro eliminado correctamente.»** El registro desaparece de la tabla.

> 📷 **[Apoyo visual pendiente — Figura 6.9-C]** Ventana de confirmación *¿Eliminar suministro permanentemente?*.

**Qué cambia al eliminar un insumo**

| Área | Efecto |
|---|---|
| **Catálogo de la sucursal** | El registro se borra de forma definitiva. |
| **Existencias y movimientos** | Se eliminan los que estén asociados al insumo. |
| **Otras sucursales** | Sus insumos no cambian, aunque tengan el mismo nombre o SKU. |
| **Categoría** | Se conserva. Si era el único insumo que la usaba, en cualquier sucursal, la categoría ya puede eliminarse (ver [6.8](#68-categorías-de-insumos)). |
| **Citas y servicios** | No cambian, porque los insumos no se asocian a ellos. |
| **Nombre y SKU** | Quedan disponibles en esa sucursal. |

**Errores frecuentes y cómo resolverlos**

Consulte también los errores comunes del apartado [6.1](#61-conceptos-generales).

| Situación o mensaje | Causa | Qué hacer |
|---|---|---|
| *El nombre es obligatorio.* / *La unidad es obligatoria.* | El campo está vacío o solo tiene espacios. | Capture el dato. |
| *Selecciona una sucursal.* / *Selecciona una categoría.* | No se eligió una opción. Al editar, la sucursal del insumo puede estar inactiva. | Elija la opción que corresponda. Si la sucursal está inactiva, consulte *Insumos de una sucursal inactiva*. |
| *Máximo 150 caracteres.* / *Máximo 30 caracteres.* / *Máximo 50 caracteres.* | El nombre, la unidad o el SKU, respectivamente, exceden el límite. | Abrevie el dato que muestra el mensaje. |
| *Ya existe un suministro con ese nombre en esta sucursal.* | Otro insumo de la sucursal usa el nombre. | Búsquelo y edítelo si es el mismo producto. Si es distinto, indique la diferencia en el nombre, como la presentación. |
| *Ya existe un suministro con ese SKU en esta sucursal.* | Otro insumo de la sucursal usa la clave. | Búsquela y verifique a qué producto corresponde. |
| *No tienes permiso para administrar los suministros de la sucursal seleccionada.* | Eligió una sucursal que no le corresponde. Si aparece al cargar la pantalla, es posible que su cuenta de recepcionista no tenga sucursal asignada. | Elija una sucursal que le corresponda. Si el problema continúa, solicite apoyo al gerente o asistente. |
| *El suministro, la sucursal o la categoría ya no existe. Actualiza la lista.* | Alguno de esos registros ya no está disponible; por ejemplo, otra persona eliminó la categoría. | Recargue la página y vuelva a intentarlo. |
| *No se pudo conectar con el servidor. Revisa tu conexión e intenta de nuevo.* | No hay respuesta del servidor. | Revise su conexión. Antes de repetir un alta, recargue y compruebe que no se haya creado. |
| *No se pudieron cargar los suministros. Intenta de nuevo.* | No se pudieron consultar los insumos, las sucursales o las categorías. | Presione **Reintentar**. |
| *No se pudo registrar el suministro.* / *No se pudo actualizar el suministro.* / *No se pudo eliminar el suministro.* | La operación falló. | Revise los datos y su conexión, y vuelva a intentar. |
| *Aún no hay suministros registrados.* | No hay insumos en las sucursales que usted consulta. | Registre el primero. |
| *No se encontraron suministros con esos criterios.* | Ningún insumo coincide con la búsqueda y los filtros, o filtró por una sucursal que no le corresponde. | Borre la búsqueda y elija **Todas** en los filtros. |
| No aparece la categoría o la sucursal en el formulario. | Se registró o reactivó después de cargar la pantalla, o la sucursal está inactiva. | Recargue la página. Si falta la sucursal, revise su estado con el gerente o asistente. |

**Recomendaciones de uso**

- **Use un mismo formato de nombre**, por ejemplo: producto, marca y presentación. Facilita la búsqueda y evita duplicados.
- **Registre el mismo producto con el mismo nombre, SKU y unidad** en todas las sucursales, para identificarlo con facilidad.
- **Estandarice las unidades de medida** (*pieza*, *botella*, *caja*), porque el campo admite cualquier texto.
- **No anote cantidades disponibles** en el nombre ni en la descripción: la plataforma no las actualiza. El contenido de una presentación, como *500 ml*, sí puede formar parte del nombre.
- **Edite para corregir** un error; no elimine el insumo para volver a registrarlo.
- **No elimine un insumo solo porque se agotó.**
- **Revise la sucursal antes de guardar o eliminar**, sobre todo si administra varias.
- **Antes de desactivar una sucursal**, revise que los datos de sus insumos estén correctos.

### 6.10 Estilos y cortes

**Disponible para:** Gerente/Asistente (página dedicada de administración). El recepcionista y el cliente no tienen acceso a esta página.

Este apartado describe lo propio del catálogo de estilos de corte. El funcionamiento general de las pantallas (búsqueda, filtros, paginación, formularios y confirmaciones) se explica en el apartado [6.1](#61-conceptos-generales).

> **Nota:** en la plataforma, este catálogo se llama **Estilos de corte**.

**Para qué sirve**

El catálogo reúne los **cortes que el sistema puede recomendar** a los clientes (ver [4.6](#46-recomendación-personalizada-de-cortes)). Para cada uno se registran su nombre, una descripción, las formas de rostro a las que favorece y una foto de referencia.

Un estilo de corte **no es un servicio**: no tiene precio ni duración, no se elige al agendar y no se vincula con las citas. Los servicios que se reservan se administran en [6.5](#65-servicios). El cliente no puede explorar el catálogo; conoce los estilos a través de sus recomendaciones.

**Quién accede**

| Perfil | Ruta en el menú | Qué puede hacer |
|---|---|---|
| **Gerente / Asistente** | **Gestión › Estilos de corte** | Consultar, crear, editar, dar de baja y reactivar estilos. |
| **Recepcionista** y **Cliente** | Sin acceso | — |

> **Importante:** el catálogo es **compartido por todas las sucursales**. Cualquier cambio afecta las recomendaciones de **toda la barbería**.

**Cómo se usa el catálogo en las recomendaciones**

Conviene conocer este proceso antes de capturar un estilo:

1. El sistema identifica la **estructura facial** del cliente a partir de su foto.
2. Selecciona los estilos **activos** marcados para esa estructura.
3. Si **no hay ningún estilo activo** para ella, considera **todos los estilos activos**, aunque estén marcados para otras estructuras.
4. Entre los estilos seleccionados, la recomendación toma en cuenta, entre otros datos, la foto y las preferencias del cliente. De cada estilo recibe el **nombre** y la **descripción**.

La **foto de referencia** del catálogo no se usa para decidir qué recomendar; sirve para que el cliente vea cómo es el corte.

> ⚠️ Actualmente, el análisis de la foto solo identifica cinco estructuras: **Ovalado, Redondo, Cuadrado, Rectangular y Corazón**. El formulario también ofrece **Triangular** y **Diamante**, pero el análisis **no las asigna**. Un estilo marcado **solo** con ellas se considera únicamente cuando no hay estilos activos para la estructura del cliente. Marque también las otras estructuras a las que favorezca el corte.

**Campos y reglas**

| Campo en el formulario | ¿Obligatorio? | Reglas | Ejemplo |
|---|---|---|---|
| **Nombre** | Sí | Hasta 150 caracteres. No puede coincidir con el de otro estilo, aunque esté inactivo (ver *Nombres repetidos*). | Wolf Cut |
| **Descripción** | No, pero se recomienda | Texto que describe el corte. Participa en las recomendaciones. | Corte en capas de largo medio, con volumen arriba. Requiere peinado diario. |
| **Estructuras faciales** | Sí | Marque **al menos una**: Ovalado, Triangular, Corazón, Redondo, Diamante, Cuadrado o Rectangular. Puede marcar varias. | Ovalado y Cuadrado |
| **Fotografía** | No | Una foto en formato **JPG, PNG o WEBP**, de **máximo 5 MB**. Cada estilo tiene una sola. | — |
| **Estado** | Sí, al editar | **Activo** o **Inactivo**. No aparece al registrar: los estilos nuevos quedan **activos**. | Activo |

**Nombres repetidos**

Para comparar nombres, el sistema **no distingue mayúsculas, acentos ni signos**. Además, un guion u otro signo equivale a un espacio. Por ejemplo, *Wolf Cut*, *wolf cut* y *Wolf-Cut* se consideran el mismo nombre. La letra *ñ* se compara como *n*. En cambio, *WolfCut*, escrito sin espacio, se considera distinto; evite esas variantes para no duplicar estilos.

**Consultar estilos**

1. Abra **Gestión** y presione **Estilos de corte**.
2. Revise la tabla. Al cargar la pantalla, los estilos aparecen ordenados por **nombre**.

   | Columna | Qué muestra |
   |---|---|
   | **ID** | Posición del registro en la lista (ver [6.1](#61-conceptos-generales)). |
   | **Foto** | Miniatura de la foto de referencia. El icono **Sin foto** indica que no tiene, que aún se está cargando o que no pudo cargarse. |
   | **Nombre** | Nombre del estilo. |
   | **Descripción** | Descripción capturada. Si es larga, aparece recortada; en una computadora, coloque el cursor sobre ella para verla completa. Un guion (—) indica que no tiene descripción. |
   | **Estructuras faciales** | Etiquetas con las estructuras marcadas. |
   | **Estado** | **Activo** o **Inactivo**. |
   | **Acciones** | Editar y, en los estilos activos, dar de baja. |

3. Para localizar un estilo, escriba en la barra de búsqueda parte de su **nombre**, **descripción** o **estructura facial** (por ejemplo, *redondo*).
4. Para limitar la lista, presione **Estado** y elija **Activos** o **Inactivos**. Con **Todos** se muestran ambos.

> 📷 **[Apoyo visual pendiente — Figura 6.10-A]** Pantalla *Estilos de corte* con el filtro *Estado*, el botón *Nuevo Estilo* y la tabla con fotos y estructuras faciales.

**Registrar un estilo**

1. Busque el nombre, también entre los estilos inactivos, para confirmar que no exista.
2. Presione **Nuevo Estilo**.
3. En la ventana **Registrar nuevo estilo**, capture el **Nombre**.
4. Capture la **Descripción**. Incluya características que ayuden a compararla con las preferencias de un cliente, como el largo, el acabado y el mantenimiento.
5. En **Estructuras faciales**, marque las que correspondan.
6. Si tiene la foto, presione **Elegir foto** y seleccione el archivo. Revise la vista previa. Para elegir otra, presione **Cambiar foto**; para quitar la que acaba de elegir, presione **Descartar foto nueva**.
7. Presione **Guardar Estilo**. Mientras se procesan los datos y la foto, el botón muestra *Guardando...*
8. Compruebe el aviso **«Estilo registrado correctamente.»** El estilo aparece al principio de la lista; al volver a cargar la pantalla ocupa su lugar en el orden por nombre.

> 📷 **[Apoyo visual pendiente — Figura 6.10-B]** Ventana *Registrar nuevo estilo* con las estructuras faciales marcadas y la vista previa de una foto.

**Si la foto no se pudo subir**

El sistema guarda primero los datos y después la foto. Si falla la segunda parte, la ventana se cierra y aparece un aviso como **«Estilo registrado correctamente, pero no se pudo subir la foto. Intenta de nuevo.»** (o *actualizado*, al editar).

En ese caso, **el estilo sí quedó guardado**: no vuelva a registrarlo.

1. Recargue la página y localice el estilo.
2. Si estaba reemplazando una foto, compruebe cuál se muestra, porque es posible que la anterior **ya no esté disponible**.
3. Edite el estilo, elija de nuevo la foto y guarde.

**Editar un estilo**

1. Localice el estilo y presione el icono de **lápiz**.
2. En la ventana **Editar estilo de corte**, modifique solo lo necesario. Para quitar la descripción, deje el campo vacío.
3. Revise las **Estructuras faciales**. Debe quedar marcada al menos una.
4. Para agregar o reemplazar la foto, presione **Elegir foto** o **Cambiar foto**. Si no elige otra, se conserva la actual.
5. Revise el campo **Estado**.
6. Presione **Actualizar Estilo**.
7. Compruebe el aviso **«Estilo actualizado correctamente.»**

Tenga presente lo siguiente:

- **No es posible quitar una foto** sin reemplazarla. El enlace **Descartar foto nueva** solo cancela la que eligió y todavía no ha guardado.
- **Al cambiar el nombre**, el sistema conserva la foto y la asocia con el nombre nuevo. Para ello necesita acceder al almacenamiento de fotos; si no puede, el cambio no se guarda.
- Los cambios en la descripción, las estructuras o el estado se aplican a las **recomendaciones que se soliciten después**.
- El **historial de recomendaciones** muestra el **nombre y la foto actuales** del estilo. Los textos de las recomendaciones anteriores no se reescriben y podrían mencionar el nombre anterior.

**Dar de baja un estilo**

En este catálogo, **dar de baja no borra el estilo**: lo deja **Inactivo** y conserva su descripción, sus estructuras faciales y su foto.

*Antes de darlo de baja:* compruebe que, para cada estructura que tiene marcada y que el análisis puede identificar, quede **otro estilo activo**. Puede escribir el nombre de la estructura en la búsqueda y filtrar por **Activos**. Si una estructura se queda sin estilos, el sistema considera todos los estilos activos para esos clientes. Revise también las etiquetas de cada resultado, porque la búsqueda incluye el nombre y la descripción.

> ⚠️ **No deje el catálogo sin estilos activos.** En ese caso, no se pueden generar recomendaciones nuevas.

*Para darlo de baja:*

1. Localice el estilo y presione el icono de **bote de basura**.
2. En la ventana **¿Dar de baja el estilo?**, verifique el nombre y las estructuras faciales.
3. Presione **Sí, dar de baja**, o **Cancelar** para no hacer cambios.
4. Compruebe el aviso **«Estilo dado de baja correctamente.»** El estilo cambia a **Inactivo** y deja de mostrar el bote de basura. Si está viendo solo los **Activos**, desaparece de la lista.

También puede darlo de baja al editarlo, cambiando **Estado** a **Inactivo**. En ese caso no se abre la ventana de confirmación; el cambio se aplica al presionar **Actualizar Estilo**.

> 📷 **[Apoyo visual pendiente — Figura 6.10-C]** Ventana de confirmación *¿Dar de baja el estilo?* con el nombre y las estructuras faciales.

**Qué cambia al dar de baja un estilo**

| Área | Efecto |
|---|---|
| **Recomendaciones nuevas** | El estilo deja de tomarse en cuenta. |
| **Recomendaciones anteriores** | El estilo **sigue apareciendo** en el historial de los clientes a quienes se les recomendó. |
| **Catálogo** | Se conserva como **Inactivo**, con sus datos y su foto. |
| **Nombre** | Sigue reservado; no puede usarse en un estilo nuevo. |
| **Citas y servicios** | No cambian. |

**Reactivar un estilo**

1. Presione **Estado** y elija **Inactivos**.
2. Presione el icono de **lápiz** del estilo.
3. Revise la descripción, las estructuras faciales y la foto.
4. Cambie **Estado** a **Activo** y presione **Actualizar Estilo**.
5. Compruebe el aviso **«Estilo actualizado correctamente.»** El estilo vuelve a tomarse en cuenta en las recomendaciones nuevas.

**Errores frecuentes y cómo resolverlos**

Consulte también los errores comunes del apartado [6.1](#61-conceptos-generales).

| Situación o mensaje | Causa | Qué hacer |
|---|---|---|
| *El nombre es obligatorio.* | El nombre está vacío o solo tiene espacios. | Capture el nombre del estilo. |
| *Máximo 150 caracteres.* | El nombre excede el límite. | Abrevie el nombre y use la descripción para el detalle. |
| *Selecciona al menos una estructura facial.* | No hay ninguna casilla marcada. | Marque al menos una. |
| *La foto debe ser JPG, PNG o WEBP.* | El archivo tiene otro formato. No sustituye a la foto que ya hubiera elegido. | Convierta la imagen o elija otra; cambiar solo la extensión del nombre no convierte el formato. |
| *La foto no puede superar los 5 MB.* | El archivo es demasiado grande. | Reduzca su tamaño o resolución, o elija otro. |
| Aviso de que el estilo se guardó, *pero no se pudo subir la foto*. | Los datos se guardaron, pero falló la carga de la foto. | Siga los pasos de *Si la foto no se pudo subir*. |
| *Ya existe un estilo de corte con ese nombre.* | El nombre equivale al de otro estilo, quizá inactivo. | Búsquelo con el filtro **Inactivos** y reactívelo, o use un nombre distinto. |
| *El estilo de corte ya no existe. Actualiza la lista.* | El registro ya no está disponible. | Recargue la página. |
| *No tienes permiso para administrar los estilos de corte.* | La cuenta no tiene el perfil de gerente o asistente. | Inicie sesión con la cuenta correcta o solicite apoyo. |
| *No se pudo acceder al almacenamiento de fotos. Intenta más tarde.* | El sistema no pudo comunicarse con el almacenamiento de fotos, por ejemplo, al cambiar un nombre. | Intente más tarde. Si persiste, solicite apoyo. |
| *No se pudo conectar con el servidor. Revisa tu conexión e intenta de nuevo.* | No hay respuesta del servidor. | Revise su conexión. Antes de repetir un alta, recargue y compruebe que no se haya creado. |
| *No se pudieron cargar los estilos. Intenta de nuevo.* | No se pudieron consultar los estilos o las estructuras faciales. | Presione **Reintentar**. |
| *No se pudo registrar el estilo.* / *No se pudo actualizar el estilo.* / *No se pudo dar de baja el estilo.* | La operación falló. Al cambiar un nombre, también puede deberse al almacenamiento de fotos. | Revise los datos y su conexión, y vuelva a intentar. Si persiste, solicite apoyo. |
| *El catálogo de estilos está vacío. Registra el primero con "Nuevo Estilo".* | Todavía no hay estilos. | Registre el primero. |
| *No se encontraron estilos con esos criterios.* | Ningún registro coincide con la búsqueda y el filtro. | Borre la búsqueda y elija **Todos**. |
| La tabla muestra **Sin foto** en un estilo que tiene una. | La imagen aún se está cargando o no pudo cargarse. | Espere unos momentos o recargue la página. |
| Un estilo nunca aparece en las recomendaciones. | Está inactivo, solo tiene marcadas *Triangular* o *Diamante*, o no resulta adecuado para quienes lo han solicitado. | Revise su estado, sus estructuras y su descripción. Estar en el catálogo no garantiza que se recomiende. |

**Recomendaciones de uso**

- **Mantenga al menos un estilo activo para cada estructura** que el análisis identifica: Ovalado, Redondo, Cuadrado, Rectangular y Corazón. Es preferible tener varios, para ofrecer opciones según las preferencias.
- **Marque solo las estructuras a las que el corte realmente favorece.** Marcar todas reduce la utilidad de la selección.
- **Escriba descripciones concretas y comparables:** largo, laterales, parte superior, mantenimiento, tipo de cabello y ocasión.
- **Incluya variedad** de largos y niveles de mantenimiento, para atender distintas preferencias.
- **Use fotos claras y representativas**, en las que el corte se aprecie bien, y solo si tiene autorización para utilizarlas, sobre todo si aparece una persona.
- **No incluya precios, promociones ni nombres de sucursales** en el nombre o la descripción.
- **Edite para corregir o mejorar**, no para convertir un estilo en otro: el historial mostraría el nombre y la foto nuevos. Para un corte distinto, registre un estilo nuevo.
- **Dé de baja los estilos que ya no se ofrezcan**, después de comprobar que cada estructura conserve alternativas.
- **Confirme con los barberos** que pueden realizar los cortes activos.

---

## 7. Soporte técnico

El soporte técnico de la plataforma está a cargo del **equipo de desarrollo**. Para solicitar ayuda, envíe un correo electrónico a:

**[soporte@prsolutions.com](mailto:soporte@prsolutions.com)**

### 7.1 Antes de contactar a soporte

Muchas situaciones pueden resolverse sin ayuda. Antes de escribir:

1. **Revise la tabla *Errores frecuentes y cómo resolverlos*** del apartado que corresponde a la tarea que estaba realizando.
2. **Verifique su conexión a internet** y que utilice un navegador compatible (ver [2. Requisitos de acceso](#2-requisitos-de-acceso)).
3. **Compruebe que haya iniciado sesión con la cuenta correcta.** Las opciones y los registros visibles dependen del perfil y, en el caso del personal, de las sucursales asignadas.
4. **Recargue la página.** Antes de hacerlo, tome nota del mensaje que aparece y considere que los datos sin guardar se perderán.
5. **Revise si la operación sí se registró** antes de repetirla, por ejemplo, en el listado de citas. Así evita registros duplicados.

Si el problema continúa, envíe su reporte a soporte.

### 7.2 Cuentas y contraseñas

**Contraseña olvidada**

La plataforma aún no permite recuperar la contraseña desde la pantalla de inicio de sesión (ver [3.6](#36-recuperación-de-contraseña)). Proceda según su caso:

| Situación | Qué hacer |
|---|---|
| **Cliente** con la sesión todavía abierta | Cambie la contraseña desde **Mi perfil**; no se solicita la contraseña actual (ver [5.5](#55-mi-perfil)). No necesita contactar a soporte. |
| **Cliente** sin una sesión abierta | Escriba a soporte e indique el correo con el que está registrado. |
| **Recepcionista** | Solicite al gerente o asistente que le asigne una contraseña nueva (ver *Restablecer la contraseña de un recepcionista* en [6.6](#66-personal)). Si no es posible, escriba a soporte. |
| **Gerente / Asistente** | Escriba a soporte e indique el correo con el que está registrado. |

> **Importante:** si un cliente olvidó su contraseña, **no elimine su cuenta para registrarla de nuevo**. Se perderían de forma definitiva su avance en el programa de fidelidad y otros datos (ver [6.7](#67-clientes)).

**Solicitud de cuentas**

| Tipo de cuenta | Cómo obtenerla |
|---|---|
| **Cliente** | No requiere solicitud: cada persona puede crear su cuenta (ver [3.2](#32-registro-de-un-cliente-nuevo)). El personal también puede registrar clientes (ver [6.7](#67-clientes)). |
| **Recepcionista** | La crea el gerente o asistente de la sucursal desde la pantalla **Personal** (ver [6.6](#66-personal)). Quien vaya a usar la cuenta debe solicitarla a esa persona, no a soporte. |
| **Gerente / Asistente** | Solicítela por correo a soporte. Incluya el nombre completo, el correo y el teléfono de la persona que usará la cuenta, así como las sucursales que tendrá a su cargo. |

> Los **barberos** no necesitan cuenta, porque no ingresan a la plataforma. El gerente o asistente los registra desde la pantalla **Personal** (ver [6.6](#66-personal)).

### 7.3 Otras situaciones que atiende soporte

Además de los problemas que persistan después de las revisiones anteriores, escriba a soporte en los siguientes casos:

- **Cambiar al gerente de una sucursal** o corregir las sucursales asignadas a una cuenta de gerente. La plataforma no permite hacerlo desde sus pantallas. Cuando este manual indique acudir al *administrador del sistema*, utilice el mismo correo de soporte.
- **Cambiar o desvincular la cuenta de Telegram** que recibe los recordatorios (ver [5.4](#54-recordatorios)).

Las solicitudes relacionadas con la operación diaria de la barbería, como los cambios de turno o las modificaciones al catálogo de servicios, corresponden al gerente o asistente.

### 7.4 Cómo reportar un problema

Un reporte completo permite identificar la falla con mayor facilidad. Escriba un asunto breve y descriptivo, por ejemplo, *Error al reprogramar una cita*, e incluya:

| Dato | Qué indicar |
|---|---|
| **Identificación** | Su nombre, su perfil (cliente, recepcionista o gerente/asistente) y el correo con el que inicia sesión. |
| **Sucursal** | La sucursal relacionada con el problema, si corresponde. |
| **Fecha y hora** | Cuándo ocurrió el problema. |
| **Tarea** | La pantalla en la que estaba y lo que intentaba hacer. |
| **Pasos** | Lo que hizo, en orden, antes de que apareciera el problema, y si vuelve a ocurrir al repetirlo. |
| **Resultado** | Lo que esperaba que sucediera y lo que sucedió. |
| **Mensaje de error** | El texto exacto que apareció en pantalla. |
| **Equipo** | El tipo de dispositivo (computadora, tableta o teléfono), el sistema operativo y el navegador que utiliza, con su versión si la conoce. |
| **Capturas de pantalla** | Si es posible, adjunte imágenes en las que se aprecie el problema. |

Según el problema, agregue también:

- **Citas:** la fecha y hora de las citas afectadas, la sucursal y el barbero.
- **Programa de fidelidad:** la fecha y hora de las citas afectadas y el avance que muestra la pantalla.
- **Recordatorios:** la fecha y hora de la cita afectada.
- **Reportes:** la sucursal, el periodo y los datos de búsqueda utilizados.

**Cuide la información que envía**

- **Nunca envíe contraseñas**, ni la suya ni la de otra persona. Revise que tampoco sean visibles en las capturas.
- **No envíe el código QR para vincular Telegram** ni capturas en las que aparezca.
- **Oculte en las capturas los datos personales de otras personas** que no sean necesarios para explicar el problema, como nombres, teléfonos o correos de clientes.
- **No adjunte fotografías de rostros.** Si el problema es con la recomendación de cortes, describa lo ocurrido y copie el mensaje que apareció.

---

## Anexo A. Glosario

Este glosario reúne, en orden alfabético, los términos que se utilizan en la plataforma y en este manual. Las definiciones describen el significado de cada término **dentro de este sistema**. Cuando corresponde, se indica el apartado donde se explica con más detalle.

| Término | Definición | Ver |
|---|---|---|
| **Agendada** | Estado de una cita programada que está pendiente de atenderse. | [4.3.3](#433-estado-y-progreso-de-la-cita) |
| **Agendar** | Reservar un horario con un barbero para recibir uno o más servicios. También se le llama *programar* una cita. | [4.3.1](#431-programación-de-citas) |
| **Almacenamiento local** | Espacio del navegador (`localStorage`) en el que el sistema guarda los datos necesarios para conservar la sesión iniciada. | [2.1](#21-navegador-web-compatible) |
| **Asistente** | Véase **Gerente / Asistente**. | — |
| **Ausencia** | Estado de una cita a la que el cliente no se presentó. Puede asignarse automáticamente o ser marcada por la recepción. En algunas pantallas se utiliza el término *inasistencia*. | [4.3.3](#433-estado-y-progreso-de-la-cita) |
| **Baja (dar de baja)** | Acción que deja un registro fuera de operación, pero lo conserva como **inactivo** junto con su historial. En algunos catálogos se le llama *desactivación*. No es lo mismo que una **eliminación definitiva**. | [6.1](#61-conceptos-generales) |
| **Barbero** | Persona que atiende las citas. El gerente o asistente la registra como parte del personal, pero no tiene cuenta ni acceso a la plataforma. | [6.6](#66-personal) |
| **Bot de Telegram** | Cuenta automatizada de Mr. Barber en Telegram. Confirma la vinculación de la cuenta del cliente y envía los recordatorios. | [4.4](#44-recordatorios-automáticos) |
| **Cancelada** | Estado de una cita que se canceló antes de iniciar. Se conserva en el historial y deja libre el horario del barbero. | [4.3.2](#432-consulta-edición-reprogramación-y-cancelación) |
| **Catálogo** | Lista de información base que la barbería registra y mantiene para que el sistema funcione, como las sucursales, el personal, los servicios o los insumos. | [6.1](#61-conceptos-generales) |
| **Categoría** | Grupo que sirve para clasificar los servicios o los insumos. Cada uno de estos dos catálogos tiene sus propias categorías. | [6.4](#64-categorías-de-servicios) y [6.8](#68-categorías-de-insumos) |
| **Check-in** | Registro de la llegada del cliente. La cita pasa al estado **Iniciada**. Lo realiza el personal, salvo en los servicios sin cita, en los que el sistema lo registra automáticamente. | [5.2.6](#526-registrar-la-llegada-del-cliente-check-in) |
| **Cita** | Reservación de un horario con un barbero, en una sucursal, para recibir uno o más servicios. | [4.3](#43-gestión-de-citas) |
| **Cita con recompensa** | Cita que incluye un servicio gratis del programa de fidelidad. El servicio gratuito es el más barato de la cita. | [4.7](#47-programa-de-fidelidad) |
| **Cliente** | Perfil de la persona que recibe los servicios y que, con su cuenta, puede gestionar sus propias citas. | [1.3](#13-perfiles-de-usuario) |
| **Cliente registrado** | Cliente que tiene una cuenta en la plataforma. Sus citas aparecen en su historial, suman al programa de fidelidad y pueden generar recordatorios. | [4.3.1](#431-programación-de-citas) |
| **Código QR** | Imagen que el cliente escanea con su teléfono para vincular su cuenta de la plataforma con Telegram. | [5.4](#54-recordatorios) |
| **Completada** | Estado de una cita que ya se atendió y terminó. | [4.3.3](#433-estado-y-progreso-de-la-cita) |
| **Confianza** | Porcentaje orientativo que indica qué tan seguro está el sistema de una recomendación de corte. | [4.6](#46-recomendación-personalizada-de-cortes) |
| **Credenciales** | Correo electrónico y contraseña con los que se inicia sesión. | [2.3](#23-credenciales-de-acceso) |
| **CRUD** | Nombre que reciben las cuatro operaciones básicas sobre un registro: crear, consultar, actualizar y eliminar. | [6.1](#61-conceptos-generales) |
| **Disponibilidad** | Horarios libres de un barbero en los que cabe la duración completa de una cita. El sistema la calcula según su turno, sus demás citas y los días de operación. | [4.3.1](#431-programación-de-citas) |
| **Eliminación definitiva** | Acción que borra un registro. No se puede deshacer. | [6.1](#61-conceptos-generales) |
| **Estado de una cita** | Indicador del punto en que se encuentra una cita: **Agendada**, **Reagendada**, **Iniciada**, **Completada**, **Cancelada** o **Ausencia**. Los tres últimos son estados finales. | [4.3.3](#433-estado-y-progreso-de-la-cita) |
| **Estilo de corte** | Corte de cabello registrado en el catálogo de la barbería, que el sistema puede sugerir en una recomendación. | [6.10](#610-estilos-y-cortes) |
| **Estructura facial** | Forma del rostro que el sistema identifica a partir de una fotografía para sugerir cortes: ovalada, redonda, cuadrada, rectangular o de corazón. | [4.6](#46-recomendación-personalizada-de-cortes) |
| **Existencias** | Cantidad disponible de un insumo. El control de existencias aún no está disponible. | [4.9](#49-funcionalidades-en-desarrollo) |
| **Gerente / Asistente** | Perfil de usuario que administra las sucursales a su cargo: sus citas, personal e insumos, además de consultar reportes. También administra clientes y catálogos compartidos. | [1.3](#13-perfiles-de-usuario) |
| **Inactivo** | Registro que se conserva en el sistema, pero que no está disponible para operaciones nuevas. | [6.1](#61-conceptos-generales) |
| **Inasistencia** | Véase **Ausencia**. | — |
| **Iniciada** | Estado de una cita en curso, después de que se registra la llegada del cliente. | [4.3.3](#433-estado-y-progreso-de-la-cita) |
| **Insumo** | Producto o material de uso interno de una sucursal, como tijeras o shampoo. En las pantallas de la plataforma aparece como **suministro**. | [6.9](#69-insumos) |
| **Modo consulta** | Forma de acceso a una pantalla en la que se pueden ver, buscar y filtrar los registros, pero no crearlos, modificarlos ni eliminarlos. | [6.1](#61-conceptos-generales) |
| **Perfil** | Tipo de usuario que determina las pantallas y las acciones disponibles: **Cliente**, **Recepcionista** o **Gerente / Asistente**. También se le llama *rol*. No debe confundirse con la pantalla **Mi Perfil**, donde el cliente administra sus datos. | [1.3](#13-perfiles-de-usuario) |
| **Personal** | En general, los usuarios que trabajan en la barbería: recepcionistas y gerentes o asistentes. En la pantalla **Personal** se administran únicamente barberos y recepcionistas. | [6.6](#66-personal) |
| **Preferencias** | Texto opcional con el que el cliente describe lo que busca al solicitar una recomendación de corte. | [5.3](#53-obtener-una-recomendación-de-corte) |
| **Programa de fidelidad** | Beneficio para clientes registrados: al completar 6 citas, la siguiente que se agende incluye un servicio gratis. En las pantallas aparece como **Programa de lealtad**. | [4.7](#47-programa-de-fidelidad) |
| **Reagendada** | Estado de una cita a la que se le cambió la fecha, la hora o el barbero. Se comporta igual que una cita **Agendada**. | [4.3.3](#433-estado-y-progreso-de-la-cita) |
| **Reactivar** | Volver a poner en operación un registro **inactivo**. | [6.1](#61-conceptos-generales) |
| **Recepcionista** | Perfil del personal que atiende la operación de su sucursal: gestiona sus citas e insumos y también administra clientes. | [1.3](#13-perfiles-de-usuario) |
| **Recomendación de corte** | Sugerencia de estilos del catálogo basada en la estructura facial del cliente y en sus preferencias. Es solo una guía de apoyo. | [4.6](#46-recomendación-personalizada-de-cortes) |
| **Recompensa** | Servicio gratis que otorga el programa de fidelidad y que se aplica automáticamente al agendar una cita. | [4.7](#47-programa-de-fidelidad) |
| **Recordatorio** | Aviso sobre una cita próxima que el cliente recibe por Telegram, aproximadamente 24 y 4 horas antes, según la anticipación con la que se haya agendado. | [4.4](#44-recordatorios-automáticos) |
| **Reporte de desempeño** | Consulta de las citas y los servicios agendados y finalizados por los barberos de una sucursal durante un periodo. | [4.8](#48-generación-de-reportes-administrativos) |
| **Reprogramar** | Cambiar la fecha, la hora o el barbero de una cita. La cita pasa al estado **Reagendada**. | [4.3.2](#432-consulta-edición-reprogramación-y-cancelación) |
| **Seguimiento** | Línea de tiempo del detalle de una cita que muestra sus hechos relevantes, con fecha y hora. | [4.3.3](#433-estado-y-progreso-de-la-cita) |
| **Servicio** | Trabajo que ofrece la barbería y que puede incluirse en una cita. Tiene una duración y un precio. | [6.5](#65-servicios) |
| **Servicio sin cita (*walk-in*)** | Atención a un cliente que llega sin haber agendado. El personal la registra el mismo día y en los listados se identifica con la etiqueta **Walk-in**. | [5.2.7](#527-registrar-un-servicio-sin-cita) |
| **Servicios agendados y finalizados** | En los reportes, los *agendados* son todos los servicios de las citas del periodo, sin importar su estado; los *finalizados* son solo los de citas **Completadas**. | [4.8](#48-generación-de-reportes-administrativos) |
| **Sesión** | Periodo durante el cual una persona permanece identificada en la plataforma después de ingresar sus credenciales. Dura hasta 24 horas. | [3.4](#34-expiración-de-la-sesión) |
| **SKU** | Clave opcional que sirve para identificar un insumo. No puede repetirse dentro de la misma sucursal. | [6.9](#69-insumos) |
| **Sucursal** | Cada uno de los locales de la barbería. | [6.2](#62-sucursales) |
| **Suministro** | Véase **Insumo**. | — |
| **Turno** | Horario de trabajo, con hora de inicio y de fin, que se asigna a barberos y recepcionistas. En el caso de los barberos, delimita los horarios en que pueden recibir citas. | [6.3](#63-turnos) |
| **Unidad de medida** | Unidad en la que se maneja un insumo, por ejemplo, *botella*. | [6.9](#69-insumos) |
| **Visitante** | Persona sin cuenta para quien el personal registra una cita, capturando solo su nombre. Su cita no suma al programa de fidelidad ni genera recordatorios. | [4.3.1](#431-programación-de-citas) |

---

*Las secciones marcadas como «por desarrollar» se completarán en las siguientes entregas de este manual.*
