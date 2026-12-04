# Cómo seguimos con el backend de CowPay

## Qué dejamos preparado

Usamos PostgreSQL en la nube para compartir los datos de prueba, Prisma para leer y cambiar esos datos desde el servidor de Next.js, y Better Auth para manejar contraseñas y sesiones. En el [recorrido del modelo de datos](modelo-de-datos.md) dejamos cómo armamos el esquema, las migraciones y la conexión.

| Área | Qué tenemos en el código | Qué falta conectar |
| --- | --- | --- |
| SuperAdmin | Inicio y cierre de sesión, recuperación por correo, lista y ficha de restaurantes, creación y edición de restaurantes, desactivación y reactivación, y creación de Admin desde la ficha. | Completar la gestión de administradores y conectar el campo del logo. |
| Admin | Panel protegido, listado de personal, creación, desactivación, reactivación, eliminación y recuperación de contraseñas de su restaurante. | Conectar la solicitud de recuperación de Admin a SuperAdmin. |
| Mesero, Cocina y Caja | Inicio y cierre de sesión, páginas protegidas y solicitud de contraseña al Admin de su restaurante. | Completar las operaciones de cada panel. |
| Comensal | Modelo de cuenta y pantallas iniciales. | Conectar registro público, inicio y cierre de sesión. |

## Cómo probamos en nuestro computador

1. Recibimos los cambios del backend en nuestra rama siguiendo la [guía de trabajo colaborativo](trabajo-colaborativo.md). Si ya tenemos una tarea en curso, guardamos nuestro avance antes de traer esos cambios.
2. Desde la raíz de CowPay, ejecutamos `pnpm install` para instalar las dependencias y `pnpm exec prisma generate` para generar el cliente de Prisma que usa el código. Volvemos a generar ese cliente si recibimos cambios en `schema.prisma`.
3. Preparamos nuestro `.env` con la [guía de conexión compartida](modelo-de-datos.md#conectarnos-a-la-base-compartida-desde-cada-pc). Oscar comparte `DATABASE_URL` por privado y cada uno genera su `BETTER_AUTH_SECRET` en su PC. El `.env` se queda fuera de GitHub.
4. Ejecutamos `pnpm dev` para abrir CowPay en nuestro computador. Para probar un acceso de personal, entramos primero con nuestro SuperAdmin, creamos o elegimos un restaurante de prueba, creamos un Admin desde su ficha y, con ese Admin, creamos la cuenta en `/admin/personal`. Probamos el acceso de Mesero en `/mesero/login`.

Las migraciones son los cambios de estructura de la base y quedan guardadas en `prisma/migrations`. Conservamos esos archivos en GitHub. Cuando haya una migración nueva para la base compartida, Oscar revisa el SQL y aplica la migración una vez con `pnpm exec prisma migrate deploy`. Los demás generamos nuestro cliente local cuando cambie el esquema. No necesitamos volver a crear las tablas ni correr el seed para probar la base compartida.

## Cómo conectamos un CRUD

CRUD significa **crear, consultar, editar y dar de baja**. Podemos seguir el código de restaurantes porque ya tenemos las cuatro operaciones. La baja de un restaurante cambia su estado a `INACTIVO` y podemos volver a `ACTIVO` desde su ficha.

| Lo que queremos hacer | Dónde lo vemos en CowPay |
| --- | --- |
| Crear | El [formulario de restaurante](../src/features/superadmin/pages/NuevoRestaurantePage.tsx) envía los datos a [la acción `crearRestaurante`](../src/app/superadmin/%28panel%29/restaurantes/nuevo/page.tsx), que guarda el registro. |
| Consultar | [La lista](../src/app/superadmin/%28panel%29/restaurantes/page.tsx) consulta varios con `findMany`. [La ficha](../src/app/superadmin/%28panel%29/restaurantes/%5Bid%5D/page.tsx) consulta uno por ID con `findUnique`. |
| Editar | En la ficha, `guardarCambios` revisa lo que llegó del formulario y guarda los cambios con `update`. |
| Dar de baja | En esa misma ficha, `cambiarEstado` guarda `INACTIVO` para desactivar o `ACTIVO` para reactivar. |

### Cuentas de personal

El [panel de personal](../src/app/admin/%28panel%29/personal/page.tsx) obtiene el restaurante de la sesión del administrador en cada operación. **Desactivar** bloquea el acceso y cierra las sesiones. **Reactivar** permite iniciar sesión de nuevo. **Eliminar** borra la cuenta, su credencial y sus sesiones.

El personal usa **Olvidé mi contraseña** en el acceso de su cargo. El administrador revisa la solicitud desde **Cuentas de personal** y puede aprobarla para enviar un enlace de un solo uso, válido durante 30 minutos. También puede asignar una contraseña nueva desde la cuenta. En ambos casos se cierran las sesiones anteriores y se envía un aviso sin incluir la contraseña.

Para enviar con Gmail, configura `GMAIL_SMTP_USER` con la dirección de la cuenta de CowPay y `GMAIL_SMTP_APP_PASSWORD` con su contraseña de aplicación en el `.env` del servidor que envía el correo. Guarda esa contraseña solo en el servidor. Para recibir o abrir el enlace, el personal no necesita las credenciales de Gmail.

Si las dos variables de Gmail están vacías, CowPay usa Resend con `RESEND_API_KEY` y `RESEND_FROM_EMAIL`. Con `onboarding@resend.dev`, el destinatario debe ser el correo de la cuenta de Resend. Para enviar a otros destinatarios con Resend, usa un remitente de un dominio verificado. Si el envío falla, el panel muestra el motivo y permite volver a intentar.

Los enlaces apuntan a `BETTER_AUTH_URL`. En una prueba en el mismo computador, usa la dirección y el puerto que muestra `pnpm dev`. Si el empleado abre el enlace desde otro equipo, configura una URL de CowPay accesible desde ese equipo. Reinicia Next.js después de guardar el `.env`.

## Logo del restaurante

`Restaurante.logoUrl` ya guarda la dirección de una imagen. Podemos probar con `/media/admin/arepique.jpeg`, que corresponde a un archivo en `public`. Queda pendiente conectar el campo al formulario de SuperAdmin y hacer que la [barra de Admin](../src/features/admin/components/AdminTopbar.tsx) muestre el logo de su restaurante. Después podemos dejar que el Admin lo cambie desde su propia cuenta, usando el `restauranteId` de su sesión. Para permitir que subamos archivos desde el computador, guardaremos las imágenes en un almacenamiento compartido y seguiremos guardando su dirección en `logoUrl`.
