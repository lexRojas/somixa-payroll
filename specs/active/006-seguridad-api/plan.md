# Plan — 006-seguridad-api

## Identificador y nombre
- Especificación: `006-seguridad-api`
- Carpeta: `specs/active/006-seguridad-api/`

## Tipo de cambio
Funcional + transversal (seguridad de API, autenticación).

## Objetivo
Establecer autenticación consistente para las rutas de API bajo `src/app/api/`, resolviendo que el proxy excluya `/api/` y que cada endpoint implemente verificación de sesión dispersa.

## Alcance incluido
- `src/proxy.ts`: incluir `/api/` en el matcher de verificación, con excepción para `/api/enroll` (POST y GET sin autenticación).
- Rutas API restantes bajo `src/app/api/`: requerir sesión JWT válida (cookie `access_token`).
- Redirección a `/login` cuando no hay sesión válida.

## Alcance excluido
- Migraciones SQL, cambios de esquema Prisma, datos reales.
- Cambios al endpoint de login (`src/app/api/login/[login]/[password]/route.ts`).
- Autorización (roles/permisos), rate limiting, validación de entrada avanzada.
- Secretos en código ni `.env`.

## Etapas previstas
1. Plan inicial → `plan.md` (aprobado)
2. Requisitos EARS → `specification.md`
3. Diseño técnico → `design.md`
4. Tareas de implementación → `tasks.md`
5. Plan de pruebas y aceptación → `acceptance.md`
6. Revisión de preparación
7. Implementación y pruebas (solo con aprobación explícita posterior)
8. Archivado (solo tras aceptación explícita)

## Riesgos y supuestos
- No hay migraciones ni cambios de datos.
- `proxy.ts` es el middleware custom actual (no hay `middleware.ts` de Next.js).
- La verificación JWT usa `jose` + `JWT_SECRET` + cookie `httpOnly access_token`, patrón ya existente en `carbone/route.ts`.
- `/api/enroll` se tratará como excepción de path en el proxy.

## Respuestas a preguntas abiertas (etapa 1)
P1. Solo autenticación (verificar sesión JWT).
P2. `/api/enroll` permite POST y GET sin autenticación; el resto de rutas API requieren autenticación.
P3. Centralizar en `src/proxy.ts`: quitar exclusión de `/api/`; excepción para `/api/enroll`; redirigir a `/login` sin sesión.
P4. Redirigir al login cuando no hay sesión válida.
P5. Rutas con servicios externos (Carbone, Correo) requieren autenticación como el resto.
P6. Login actual fuera de alcance; se deja sin modificar.
