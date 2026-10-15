# Diseño técnico — 006-seguridad-api

## Archivo afectado

| Archivo | Cambio |
|---------|--------|
| `src/proxy.ts` | Modificar `config.matcher` para incluir `/api/`; quitar `pathname.startsWith("/api/")` de la exclusión interna; agregar excepciones para `/api/enroll` y `/api/login` antes de verificar sesión; mantener redirección a `/login` sin sesión válida |

## Decisiones de diseño

- **DES-001**: Quitar `api` del negative lookahead en `config.matcher` para que el proxy se ejecute en rutas `/api/`. Satisface `REQ-API-001`.
- **DES-002**: Quitar `pathname.startsWith("/api/")` de la exclusión interna de la función `proxy()`. Satisface `REQ-API-001`.
- **DES-003**: Agregar excepción interna para rutas que empiezan con `/api/enroll` (cualquier método, sin autenticación). Satisface `REQ-API-002`.
- **DES-004**: Agregar excepción interna para rutas que empiezan con `/api/login` (endpoint de login, sin autenticación). Necesidad técnica para permitir obtener el token.
- **DES-005**: Mantener redirección a `/login` cuando no hay cookie `access_token` válida en rutas API protegidas. Satisface `REQ-API-003`.
- **DES-006**: Las rutas con servicios externos (Carbone: `carbone`, `contrato`, `reportes`, `reportes_test`; Correo: `correo`, `correo_quincenal`) pasarán por el proxy y requerirán sesión como el resto. Su verificación embebida existente se mantiene. Satisface `REQ-API-004`.
- **DES-007**: Sin cambios en `src/app/api/login/[login]/[password]/route.ts`. Satisface `REQ-API-005`.
- **DES-008**: Sin cambios de esquema, migraciones ni datos. Satisface `REQ-API-006`.

## Riesgos

- Al quitar `api` del matcher del proxy, todas las rutas API pasarán por el proxy. Si alguna ruta API espera recibir peticiones sin cookie (por ejemplo, webhooks externos), dejará de funcionar. No se identificaron tales rutas en el descubrimiento.
- El endpoint de login bajo `/api/login/[login]/[password]` necesita la excepción DES-004 para no bloquear el autenticación inicial.

## Preguntas abiertas

Ninguna adicional; P1–P6 respondidas en la Etapa 1.

## Trazabilidad

| Requisito | Diseño | Criterio |
|-----------|--------|----------|
| `REQ-API-001` | `DES-001`, `DES-002` | `AC-001` |
| `REQ-API-002` | `DES-003` | `AC-002` |
| `REQ-API-003` | `DES-005` | `AC-003` |
| `REQ-API-004` | `DES-006` | `AC-004` |
| `REQ-API-005` | `DES-007` | `AC-005` |
| `REQ-API-006` | `DES-008` | `AC-006` |
