# Instalar y probar CowPay

Esta guía parte del repositorio que ya tiene el equipo. Para entender de dónde vienen los datos y qué corre en el servidor, sigue la [guía del código](backend-para-el-equipo.md).

## 1. Preparar el computador

Instala Git y Node.js. Probamos con Node.js 26.13.1 y el proyecto fija **pnpm 12.21.0** en `package.json`. Si todavía no tienes pnpm, instálalo una vez con npm. Los ejemplos usan PowerShell.

```powershell
git --version
node --version
npm install --global pnpm@12.21.0
pnpm --version
```

Si PowerShell bloquea un archivo `.ps1` al lanzar npm o pnpm, usa `npm.cmd` o `pnpm.cmd` con los mismos argumentos.

## 2. Descargar o actualizar

Primera vez:

```powershell
git clone https://github.com/rx3card/cowpay.git
cd cowpay
```

Si ya tienes una copia, trabaja desde la carpeta que contiene `package.json`. Guarda tus cambios antes de cambiar de rama. Estos comandos asumen que `origin` apunta al repo del equipo. Si `origin` es tu fork, usa el remoto del equipo en el `pull`.

```powershell
git status --short --branch
git remote -v
git switch main
git pull --ff-only origin main
```

Luego instala las versiones del equipo:

```powershell
pnpm install --frozen-lockfile
```

Este comando incluye Nodemailer, que usamos para enviar correo, y las dependencias de Prisma. El repositorio ya autoriza en `pnpm-workspace.yaml` los scripts de Prisma y esbuild.

## 3. Configurar la base y la sesión

Crea `.env` al lado de `package.json`. Para trabajar contra la base compartida, pide por privado la URL de pruebas. Genera un secreto de sesión para tu copia con Node:

```powershell
node -p "require('node:crypto').randomBytes(32).toString('base64url')"
```

```dotenv
DATABASE_URL="URL de PostgreSQL de pruebas"
BETTER_AUTH_URL="http://localhost:3000"
BETTER_AUTH_SECRET="secreto generado para esta copia"
```

- `DATABASE_URL` conecta el servidor de CowPay a PostgreSQL.
- `BETTER_AUTH_URL` es la dirección real de tu servidor. Cambia el puerto si ejecutas CowPay en otro.
- `BETTER_AUTH_SECRET` protege las sesiones y debe permanecer estable mientras uses esa instancia.
- `DIRECT_URL` es opcional. Si el equipo entrega una URL directa distinta de la que usa la aplicación, ponla aquí para que Prisma CLI la prefiera.

El archivo `.env` se queda en tu PC o en el servidor donde desplegaste la aplicación. En GitHub va el código con los nombres de las variables.

## 4. Preparar Prisma y arrancar

```powershell
pnpm exec prisma generate --config prisma7.config.ts
pnpm exec prisma migrate status --config prisma7.config.ts
pnpm dev
```

`generate` prepara el cliente local en `src/generated/prisma`. Repite ese paso si cambió `schema.prisma`. `migrate status` consulta qué migraciones tiene la base. Si aparece `Database schema is up to date!`, ya puedes trabajar con esa base.

La base de pruebas compartida la actualiza una sola persona del equipo. Si se trata de una base nueva que tú controlas, o te corresponde actualizar la compartida, verifica primero que la URL apunte a la base correcta y revisa el SQL pendiente. Después aplica y comprueba:

```powershell
pnpm exec prisma migrate deploy --config prisma7.config.ts
pnpm exec prisma migrate status --config prisma7.config.ts
```

La migración del 4 de diciembre, `20261204000000_gestion_cuentas_admin`, agrega el estado de cada Admin y la fecha de corte de sus sesiones. Para incorporar migraciones existentes usa `migrate deploy`. `migrate reset` borra los datos de la base que apuntes.

`pnpm dev` muestra la dirección que debes abrir, normalmente [localhost:3000](http://localhost:3000). Si dice que ya hay otro servidor de CowPay, usa esa instancia o detén la terminal donde corre con `Ctrl+C` antes de arrancar otra.

## 5. Habilitar los correos

En la instancia que **envía** los enlaces, agrega al `.env`:

```dotenv
GMAIL_SMTP_USER="cuenta remitente de CowPay"
GMAIL_SMTP_APP_PASSWORD="contraseña de aplicación de Google"
```

En la cuenta remitente, activa la verificación en dos pasos y crea una [contraseña de aplicación](https://support.google.com/accounts/answer/185833) si Google ofrece esa opción. Guarda la credencial nueva en el servidor y reinicia `pnpm dev`. CowPay enviará con Gmail por SMTP TLS en el puerto 465. El destinatario solo necesita acceder a su buzón y a la URL del enlace.

Si el equipo ya usa Resend, puede conservarlo dejando vacías las dos variables de Gmail y configurando `RESEND_API_KEY` y `RESEND_FROM_EMAIL`. El remitente de pruebas `onboarding@resend.dev` envía al correo de la cuenta de Resend. Para otros destinatarios, usa un remitente de un dominio verificado en Resend.

Con `localhost:3000`, el enlace apunta al computador donde se abre. Para probar entre dos PC, cada uno puede arrancar CowPay en el mismo puerto con acceso a la misma base. Para que el destinatario pueda abrirlo sin ejecutar CowPay, usa una instancia que él pueda alcanzar y pon su dirección en `BETTER_AUTH_URL`.

Si falla el correo, revisa quién arrancó el servidor que lo envía, sus dos variables de Gmail, que la cuenta receptora exista y que el puerto SMTP esté disponible en esa red. En recuperación de personal, busca la causa en **Admin → Cuentas de personal**. Si el panel indica que el proveedor aceptó el envío, revisa también Spam.

### Acceso con Google, opcional

Esto sirve para iniciar sesión como **Comensal** y se configura aparte del correo SMTP. Completa `GOOGLE_CLIENT_ID` y `GOOGLE_CLIENT_SECRET` con el cliente OAuth del equipo. Registra en ese cliente la URI exacta de la instancia, por ejemplo `http://localhost:3000/api/auth/comensal/callback/google`. En modo de prueba, usa una cuenta que el proyecto de Google permita.

## 6. Probar en este orden

| Prueba | Qué deberías poder hacer |
| --- | --- |
| Comensal | Crear una cuenta en `/registro`, entrar por `/login` y pedir un enlace desde `/recuperar`. |
| Superadmin | Entrar por `/superadmin/login`, abrir un restaurante de prueba y crear, editar, desactivar o reactivar un Admin. |
| Admin | Entrar por `/admin/login`, ver solo el personal de su restaurante y probar recuperación directa en `/admin/recuperar`. |
| Mesero, Cocina o Caja | Entrar desde el login del cargo. Solicitar un cambio de clave y aprobar el envío desde `/admin/personal` con el Admin del mismo restaurante. |
| Restablecimiento | Abrir el enlace recibido, guardar otra contraseña y comprobar que el acceso funciona con la nueva. |

En la base compartida, usa cuentas de prueba existentes o crea las del restaurante desde Superadmin. Solo para iniciar una **base nueva**, puedes crear la primera cuenta interna configurando `SUPERADMIN_EMAIL` y `SUPERADMIN_PASSWORD` y ejecutando `pnpm exec tsx prisma/seed.ts`. El script comprueba que todavía no exista un Superadmin.

### Antes de abrir un PR

```powershell
git status --short --branch
git diff --check
pnpm build
```

`pnpm build` compila y verifica los tipos. Para probar el resultado compilado puedes ejecutar `pnpm start` después del build. Una compilación aprobada verifica el código y las rutas, mientras que la prueba de inicio y recuperación verifica también la base y el correo.
