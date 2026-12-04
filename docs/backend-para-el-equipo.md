# Cómo funciona CowPay

Para instalarlo, configurar la base y probar el correo, sigue [Instalar y probar CowPay](instalar-cowpay.md).

## Qué hace cada herramienta

| Herramienta | Para qué la usamos |
| --- | --- |
| Node.js y pnpm | Node ejecuta el servidor y las herramientas. pnpm instala las dependencias que fija el repositorio. |
| Next.js y React | Next.js resuelve las URLs, ejecuta código de servidor y prepara el sitio. React organiza las pantallas y el estado de los controles. |
| TypeScript y CSS Modules | TypeScript define qué datos recibe cada función. Los módulos CSS mantienen los estilos de cada pantalla en su ámbito. |
| PostgreSQL y Prisma | PostgreSQL guarda los datos. Prisma traduce las consultas de TypeScript a la base y mantiene el esquema y las migraciones. |
| Better Auth | Verifica credenciales, crea y cierra sesiones, separa el acceso por cargo y maneja la recuperación directa de cuentas. |
| Gmail SMTP y Resend | Envían los enlaces de recuperación y las notificaciones de contraseña. Resend queda disponible como alternativa configurada. |

## Dónde buscar el código

| Carpeta | Qué hay ahí |
| --- | --- |
| `src/app` | Páginas, layouts, acciones de servidor y rutas HTTP. Los paréntesis agrupan páginas sin cambiar su URL. Los corchetes representan parámetros, como el ID de un restaurante. |
| `src/features` | Formularios, componentes, estilos y datos de ejemplo por área. Es donde cambiamos la mayor parte de la interfaz. |
| `src/components/ui` | Controles que se comparten entre módulos, como el formulario de login administrativo. |
| `src/server/auth` | Sesiones, configuración de Better Auth, gestión de cuentas y envío de correo. |
| `src/server/db` y `prisma` | Conexión del servidor a la base, esquema y migraciones. Prisma genera su cliente en `src/generated/prisma`. |
| `public` | Imágenes y demás recursos estáticos. Un archivo bajo `public/media` se solicita en el navegador como `/media/...`. |

En Next.js, los archivos de `app` renderizan en el servidor por defecto. Un componente con `"use client"` puede responder a clics, cambiar la visibilidad de una clave o procesar una foto en el navegador. Un formulario puede acabar en una acción `"use server"` que comprueba permisos, consulta Prisma y devuelve el resultado a la página. Los secretos de SMTP, autenticación y PostgreSQL se leen en el servidor.

`package.json` define los comandos y las dependencias directas. `pnpm-lock.yaml` fija sus versiones resueltas y `pnpm-workspace.yaml` autoriza los scripts de instalación que usa el proyecto. `tsconfig.json` ajusta la comprobación de tipos. `prisma7.config.ts` indica a Prisma CLI dónde están el esquema y las migraciones, y qué URL usar.

## El recorrido del acceso

1. El formulario manda el correo y la contraseña al endpoint de su rol. Para Mesero, el normal es `/api/auth/mesero/sign-in/email`.
2. El archivo `route.ts` entrega la petición a Better Auth. Better Auth consulta la cuenta y compara la contraseña con su hash. Si todo está bien, guarda la sesión y entrega una cookie al navegador.
3. Al entrar a un panel, su layout pide la sesión al servidor. Si la sesión falta, venció o la cuenta ya quedó desactivada, el acceso se rechaza según las reglas del rol.
4. Al cerrar sesión, el servidor revoca la sesión actual. El proyecto limita las sesiones a dos horas desde su creación. «Recordarme» controla la persistencia de la cookie en el navegador dentro de ese límite.

El código de [Mesero](../src/server/auth/mesero.ts) es un buen ejemplo corto. [El acceso de personal](../src/server/auth/personal.ts) reutiliza la configuración para Mesero, Cocina y Caja con modelos y cookies separados. Comensal también admite nombre de usuario y, si está configurado, Google.

### Sigue un login de principio a fin

1. En [EntrarPage.tsx](../src/features/comensal/pages/EntrarPage.tsx), los campos tienen `name="identificador"` y `name="password"`. Al pulsar **Entrar**, [FormularioAcceso.tsx](../src/features/comensal/components/FormularioAcceso.tsx) crea un `FormData` con esos nombres y llama a `iniciarSesion(datos)` a través de `alEnviar`.
2. `iniciarSesion` está marcada con `async`, así que devuelve una promesa. Dentro, `await` espera la respuesta de la API y luego continúa la función. Con un valor como `ana@ejemplo.com` usa `signIn.email`. Con `ana` usa `signIn.username`. [auth-client.ts](../src/features/comensal/auth-client.ts) coloca ambas peticiones bajo `/api/auth/comensal`.
3. [route.ts](../src/app/api/auth/comensal/%5B...all%5D/route.ts) recibe la petición y la pasa a Better Auth. En [comensal.ts](../src/server/auth/comensal.ts), `prismaAdapter(prisma, ...)` conecta Better Auth al cliente de Prisma. [prisma.ts](../src/server/db/prisma.ts) crea ese cliente usando `DATABASE_URL` del servidor.
4. Better Auth busca la cuenta en `Comensal`, compara la contraseña enviada con el hash de `CredencialComensal` y, si coincide, crea una fila en `SessionComensal`. La respuesta HTTP indica al navegador que guarde la cookie de sesión.
5. `iniciarSesion` devuelve `null` si la API confirmó el acceso o un mensaje si falló. Con `null`, el formulario ejecuta `alCompletar`, que abre `/comensal`. El [layout de comensal](../src/app/%28comensal%29/comensal/layout.tsx) comprueba la sesión a partir de la cookie antes de mostrar el panel.

Para seguir otro formulario, empieza por `onSubmit` o `action`. Busca qué nombres lee en `FormData`, qué función se llama y en qué punto consulta Prisma. En [Cuentas de personal](../src/app/admin/%28panel%29/personal/page.tsx), por ejemplo, el formulario pasa los campos a la acción `gestionarPersonal`. Su caso `"editar"` llama a `editarCuentaPersonal`, que abre la transacción que guarda la cuenta.

## Cómo se organizan las cuentas

En [schema.prisma](../prisma/schema.prisma), cada rol tiene su propio modelo de usuario y sus tablas de credenciales, sesiones y verificaciones. `Restaurante` guarda la información del negocio. El campo `restauranteId` liga a los Admin y al personal a un restaurante. Las cuentas de Comensal y Superadmin tienen alcance propio.

El correo es único dentro de la tabla del rol. Un mismo correo puede existir en roles distintos. Al consultar o editar personal, el servidor toma el restaurante de la sesión de Admin y filtra con ese ID. El cliente puede indicar qué cuenta quiere editar, y el servidor comprueba que esa cuenta pertenece a su restaurante.

### Qué cambiaron las migraciones

| Migraciones | Qué agregaron o cambiaron |
| --- | --- |
| Base inicial, estado de restaurante y accesos por perfil | Crearon las cuentas y restaurantes, agregaron el estado del negocio y separaron las credenciales y sesiones por rol. |
| Correo por restaurante y retorno a correo único | Primero se probó la unicidad por restaurante. La segunda migración restauró el correo único por cargo, como está hoy. |
| Recuperación y teléfono de personal | Agregaron el estado de la cuenta, la tabla de solicitudes y la columna opcional de teléfono. El formulario actual prescinde del teléfono. |
| Límite de dos horas y gestión de Admin | Recortaron las sesiones previas y agregaron a Admin un estado y una fecha de revocación de sesiones. |

Prisma registra las migraciones aplicadas y su suma de comprobación. Cualquier ajuste futuro al esquema se incorpora con una nueva migración.

### Cómo conectamos un CRUD

- **Crear.** Superadmin envía el formulario de restaurante y el servidor revisa el nombre y el NIT antes de guardar.
- **Consultar.** [La lista de restaurantes](../src/app/superadmin/%28panel%29/restaurantes/page.tsx) busca y filtra con Prisma. La ficha consulta por ID y muestra las cuentas asociadas.
- **Editar.** [Las acciones del restaurante](../src/app/superadmin/%28panel%29/restaurantes/acciones-restaurante.ts) reciben los campos y actualizan el registro. [Las acciones de cuentas Admin](../src/app/superadmin/%28panel%29/restaurantes/%5Bid%5D/cuentas-admin.ts) trabajan con el ID de la cuenta y del negocio.
- **Desactivar.** Superadmin puede inactivar el restaurante o una cuenta Admin. Al desactivar un Admin, el servidor guarda el corte de revocación y elimina sus sesiones. Reactivar permite abrir una sesión nueva.

Para seguir una acción del personal, abre [Cuentas de personal](../src/app/admin/%28panel%29/personal/page.tsx) y luego [gestión de personal](../src/server/auth/gestion-personal.ts). La foto se comprime en el navegador si supera el límite. El servidor vuelve a revisar el tamaño y el formato antes de guardar.

## Cómo se restablece una contraseña

**Comensal, Admin y Superadmin** solicitan el cambio desde la pantalla de recuperación de su rol. Better Auth genera el token temporal y llama a [correo-restablecimiento.ts](../src/server/auth/correo-restablecimiento.ts). El destinatario abre el enlace, define la clave nueva y el servidor cierra las sesiones anteriores.

**Mesero, Cocina y Caja** primero dejan una solicitud para el administrador de su restaurante. El admin la revisa en `/admin/personal` y autoriza el envío. El enlace vence en 30 minutos. El servidor guarda un hash del token, lo consume en la misma transacción que cambia el hash de la contraseña y revoca las sesiones. El aviso final informa del cambio sin incluir la contraseña.

El servicio de correo usa Gmail si están configuradas sus dos variables. Cuando ambas faltan, usa Resend. La dirección de la instancia determina adónde lleva el enlace. El envío puede completarse aunque el enlace local no se pueda abrir desde otro equipo, por eso la prueba incluye abrirlo y volver a iniciar sesión.

## Qué se puede demostrar hoy

- Superadmin gestiona restaurantes y cuentas de Admin. Admin gestiona las cuentas del personal de su restaurante.
- Los roles conectados comprueban el acceso en el servidor. Comensal puede registrar una cuenta y solicitar recuperación directa.
- Hay pantallas que muestran ejemplos de menú, pedidos, mesas, caja, pagos, reportes o actividad. Si una pantalla lee un archivo de datos de ejemplo o usa solo estado de React, esa parte se demuestra como interfaz. Para afirmar que algo queda guardado, ubica la acción o consulta de Prisma que lo escribe.
- En desarrollo, `/demo` sirve de índice para recorrer las pantallas. El [mapa de rutas](rutas.md) conserva la planificación del proyecto.
