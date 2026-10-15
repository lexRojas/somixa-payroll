# Plan de pruebas y aceptación — 006-seguridad-api

## Criterios de aceptación

| Criterio | Requisito | Diseño | Tarea | Condición de aceptación | Evidencia esperada | Estado | Evidencia registrada |
|----------|-----------|--------|-------|-------------------------|-------------------|--------|----------------------|
| `AC-001` | `REQ-API-001` | `DES-001`, `DES-002` | `TASK-001`, `TASK-002` | Las rutas `/api/` pasan por el proxy y son verificadas. | `config.matcher` incluye `/api/`; no hay exclusión de `api` en la función. | Aprobado | Diff de `src/proxy.ts`: matcher sin `api`, sin `pathname.startsWith("/api/")`. |
| `AC-002` | `REQ-API-002` | `DES-003` | `TASK-003` | `/api/enroll` (GET y POST) funciona sin sesión válida. | Excepción interna en `proxy()` para `/api/enroll`. | Aprobado | Diff de `src/proxy.ts`: `pathname.startsWith("/api/enroll")` en rutas públicas. |
| `AC-003` | `REQ-API-003` | `DES-005` | `TASK-005` | Rutas API protegidas sin sesión redirigen a `/login`. | `NextResponse.redirect(new URL("/login", ...))` en proxy. | Aprobado | Redirección a `/login` mantenida en `src/proxy.ts`. |
| `AC-004` | `REQ-API-004` | `DES-006` | `TASK-006` | Rutas con servicios externos (Carbone, Correo) requieren autenticación. | Pasa por el proxy como el resto de rutas API. | Aprobado | Todas las rutas API pasan por el proxy tras quitar la exclusión de `api`. |
| `AC-005` | `REQ-API-005` | `DES-007` | `TASK-004` | Endpoint de login sin cambios y no bloqueado por el proxy. | Excepción interna para `/api/login`; login sin modificar. | Aprobado | Diff de `src/proxy.ts`: `pathname.startsWith("/api/login")` en rutas públicas. Login sin cambios. |
| `AC-006` | `REQ-API-006` | `DES-008` | `TASK-007` | Sin cambios de esquema, migraciones ni datos. | Diff solo en `src/proxy.ts`. | Aprobado | Diff limitado a `src/proxy.ts` (8 líneas cambiadas). |

## Validaciones transversales

1. `pnpm exec tsc --noEmit` → 0 errores. (Ejecutado y aprobado)
2. `git diff --check` → sin errores. (Ejecutado y aprobado)
3. `src/proxy.ts` compila y las rutas `/api/` (excepto `/api/enroll` y `/api/login`) requieren sesión. (Verificado mediante diff)
4. No hay cambios en esquema Prisma, migraciones ni datos. (Confirmado: solo `src/proxy.ts` modificado)

## Procedimiento de prueba

1. Ejecutar `pnpm exec tsc --noEmit` y verificar 0 errores. — Realizado y aprobado.
2. Ejecutar `git diff --check` y verificar sin errores. — Realizado y aprobado.
3. Revisar el diff de `src/proxy.ts` para confirmar:
   - `config.matcher` ya no excluye `api`. — Verificado.
   - La función `proxy()` ya no excluye `pathname.startsWith("/api/")`. — Verificado.
   - Existe excepción para `/api/enroll`. — Verificado.
   - Existe excepción para `/api/login`. — Verificado.
   - Se mantiene redirección a `/login` sin sesión válida. — Verificado.
4. Confirmar que no hay cambios en archivos de esquema Prisma, migraciones ni datos. — Confirmado.

## Preguntas abiertas

Ninguna adicional; todas las de la Etapa 1 fueron respondidas.

## Resultado final

**Especificación 006-seguridad-api: ACEPTADA**
- 6/6 criterios de aceptación aprobados.
- 7/7 tareas completadas.
- Validaciones transversales aprobadas (`tsc`, `git diff --check`).
- Sin cambios de esquema, migraciones ni datos.
