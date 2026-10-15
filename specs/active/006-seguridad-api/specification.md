# Especificación — 006-seguridad-api

## Problema
El proxy custom (`src/proxy.ts`) excluye todas las rutas que comienzan con `/api/` de la verificación de sesión, lo que deja los endpoints API sin autenticación centralizada. Algunos endpoints (ej. `carbone/route.ts`) implementan su propia verificación de sesión de forma dispersa, mientras que la mayoría no verifican nada.

## Objetivo
Establecer autenticación consistente para las rutas de API bajo `src/app/api/`, centralizando la verificación de sesión JWT en el proxy.

## Requisitos EARS

| ID | Patrón EARS | Requisito | Criterios relacionados |
|----|-------------|-----------|------------------------|
| `REQ-API-001` | Ubicuo | El sistema deberá incluir las rutas que comienzan con `/api/` en el matcher de verificación de `src/proxy.ts`, de modo que todas las peticiones a endpoints API pasen por la validación de sesión JWT. | `AC-001` |
| `REQ-API-002` | Ubicuo | El sistema deberá permitir que las peticiones GET y POST a `/api/enroll` funcionen sin requerir sesión de usuario válida. | `AC-002` |
| `REQ-API-003` | Dirigido por estado | Mientras una petición a una ruta API protegida no tenga una cookie de sesión válida, el sistema deberá redirigir al cliente a `/login`. | `AC-003` |
| `REQ-API-004` | Ubicuo | El sistema deberá requerir autenticación de sesión en las rutas API que consumen servicios externos (Carbone y correo), de la misma forma que el resto de rutas API protegidas. | `AC-004` |
| `REQ-API-005` | Ubicuo | El sistema deberá mantener el endpoint de login en `src/app/api/login/[login]/[password]/route.ts` sin cambios en su implementación actual. | `AC-005` |
| `REQ-API-006` | Ubicuo | El sistema no deberá realizar cambios en el esquema de Prisma, migraciones SQL ni datos existentes como parte de esta especificación. | `AC-006` |

## Reglas de negocio
1. Solo se verifica autenticación (presencia y validez del JWT en cookie `access_token`), no autorización por roles.
2. Las rutas que no pasan la verificación de sesión redirigen a `/login`.
3. `/api/enroll` es la única excepción de autenticación entre las rutas API.
4. El endpoint de login (`/api/login/[login]/[password]`) se mantiene sin cambios.
5. No hay cambios de esquema, migraciones ni datos.

## Alcance incluido
- `src/proxy.ts`: modificar `config.matcher` para incluir `/api/`; agregar excepción interna para `/api/enroll`.

## Alcance excluido
- Migraciones SQL, cambios de esquema Prisma, datos reales.
- Endpoint de login.
- Autorización (roles/permisos), rate limiting, validación de entrada avanzada.
- Secretos en código ni `.env`.

## Privacidad y seguridad
- No se manejan secretos ni datos personales reales en la especificación.
- La verificación usa la cookie `httpOnly access_token` y `JWT_SECRET` ya existentes.

## Trazabilidad (pendiente de completar en diseño y tareas)
- `REQ-API-001` → `DES-*` → `TASK-*` → `AC-001`
- `REQ-API-002` → `DES-*` → `TASK-*` → `AC-002`
- `REQ-API-003` → `DES-*` → `TASK-*` → `AC-003`
- `REQ-API-004` → `DES-*` → `TASK-*` → `AC-004`
- `REQ-API-005` → `DES-*` → `TASK-*` → `AC-005`
- `REQ-API-006` → `DES-*` → `TASK-*` → `AC-006`
