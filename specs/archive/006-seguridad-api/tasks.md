# Tareas de implementación — 006-seguridad-api

## Trazabilidad

| Requisito | Diseño | Criterio |
|-----------|--------|----------|
| `REQ-API-001` | `DES-001`, `DES-002` | `AC-001` |
| `REQ-API-002` | `DES-003` | `AC-002` |
| `REQ-API-003` | `DES-005` | `AC-003` |
| `REQ-API-004` | `DES-006` | `AC-004` |
| `REQ-API-005` | `DES-007` | `AC-005` |
| `REQ-API-006` | `DES-008` | `AC-006` |

## Tareas

**TASK-001 — Modificar `config.matcher` en `src/proxy.ts`** — [x] Completada
- Se quitó `api` del negative lookahead del matcher para que el proxy se ejecute en rutas `/api/`.
- Matcher nuevo: `"/((?!_next|__nextjs|static|favicon.ico|login$|enroll$|close$).*)"`
- Requisito: `REQ-API-001`. Diseño: `DES-001`.
- Criterio de finalización: El proxy se ejecuta en rutas que empiezan con `/api/`.
- Evidencia: Diff verificado en `src/proxy.ts`.

**TASK-002 — Quitar exclusión de `/api/` en la función `proxy()`** — [x] Completada
- Se eliminó `pathname.startsWith("/api/")` de la condición de exclusión interna.
- Requisito: `REQ-API-001`. Diseño: `DES-002`.
- Criterio de finalización: Las peticiones a `/api/` ya no se excluyen de la verificación interna del proxy.
- Evidencia: Diff verificado en `src/proxy.ts`.

**TASK-003 — Agregar excepción para `/api/enroll` en la función `proxy()`** — [x] Completada
- Se agregó `pathname.startsWith("/api/enroll")` a las rutas públicas sin autenticación (GET y POST).
- Requisito: `REQ-API-002`. Diseño: `DES-003`.
- Criterio de finalización: `/api/enroll` no requiere sesión válida.
- Evidencia: Diff verificado en `src/proxy.ts`.

**TASK-004 — Agregar excepción para `/api/login` en la función `proxy()`** — [x] Completada
- Se agregó `pathname.startsWith("/api/login")` a las rutas públicas sin autenticación.
- Requisito: `REQ-API-005` (necesidad técnica para obtener el token). Diseño: `DES-004`.
- Criterio de finalización: El endpoint de login no queda bloqueado por el proxy.
- Evidencia: Diff verificado en `src/proxy.ts`.

**TASK-005 — Mantener redirección a `/login` sin sesión válida en rutas API protegidas** — [x] Completada
- Se mantuvo la redirección a `/login` cuando no hay cookie `access_token` válida.
- Requisito: `REQ-API-003`. Diseño: `DES-005`.
- Criterio de finalización: Peticiones a `/api/` sin sesión redirigen a `/login`.
- Evidencia: Diff verificado en `src/proxy.ts`.

**TASK-006 — Validar que rutas con servicios externos requieren autenticación** — [x] Completada
- Las rutas `carbone`, `contrato`, `reportes`, `reportes_test`, `correo`, `correo_quincenal` pasan ahora por el proxy y requieren sesión.
- Requisito: `REQ-API-004`. Diseño: `DES-006`.
- Criterio de finalización: Estas rutas requieren autenticación como el resto de rutas API protegidas.
- Evidencia: Diff verificado; todas las rutas API ahora pasan por el proxy.

**TASK-007 — Validación transversal** — [x] Completada
- `pnpm exec tsc --noEmit` → 0 errores.
- `git diff --check` → sin errores.
- `src/proxy.ts` compila correctamente.
- Requisitos: todos. Diseño: todos.
- Criterio de finalización: Validaciones estáticas pasan.

## Dependencias

- TASK-001 antes de TASK-002.
- TASK-003 y TASK-004 después de TASK-002.
- TASK-005 después de TASK-002.
- TASK-006 y TASK-007 después de todas las anteriores.

## Preguntas abiertas

Ninguna adicional.
