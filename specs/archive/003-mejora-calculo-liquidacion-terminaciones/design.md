# Diseño técnico: 003 Mejora cálculo y gestión de liquidaciones

## Metadatos

- Estado: Aprobado
- Especificación: `../specification.md`
- Responsable: Usuario
- Fecha: 2026-10-14

## Contexto técnico

- Pantalla actual `/procesos/liquidacion` (`'use client'`): arma `dataForm`,
  llama `serverAction_getLiquidacion` y `getEmpleado`, y envía `datosSalida`
  a `POST /api/carbone` para descargar el PDF.
- `serverAction_getLiquidacion` (`src/controller/serverAction.ts:1146`)
  calcula antigüedad, extremos (`ExtremosLaborales`) y montos; su `catch`
  devuelve `undefined` y la pantalla ignora el fallo.
- `src/proxy.ts` protege rutas con cookie `access_token` (JWT `jose`) pero
  **excluye `/api`**.
- Patrón de server action con sesión: `src/app/lib/actions/periodoPago.ts`
  (`verificarSesion()` con `cookies()` + `jwtVerify`).
- Confirmación reutilizable: `src/components/ModalYesNo.tsx` (flowbite).
- `vista_empleado.sql` filtra `emp.activo = 1`: la búsqueda de empleados a
  liquidar solo muestra activos.
- El catálogo `Terminacion` no tiene filas sembradas, no se lee en ninguna
  parte y su FK en `Empleado` siempre llega `NULL`.
- `pnpm exec tsc --noEmit` falla por `doc/page-template.tsx` (no importado).

## Solución propuesta

1. Al procesar la terminación se valida el formulario, se calculan los días
   laborados según `unidad_pago` (informativos), se calculan los extremos y
   se **persiste** una `Liquidacion` pendiente (upsert por empleado) con un
   `payload` snapshot para regenerar el PDF; después se descarga el PDF.
2. La nueva pantalla **Ver Liquidaciones** lista registros con filtro
   pendientes/aprobadas y permite Ver (PDF), Aprobar (transacción de baja +
   PDF) y Borrar (pendientes, con confirmación).
3. Se endurece `/api/carbone` (sesión + sin logs de cuerpos), se limpia
   código muerto, se extrae `FilaSalario`, se eliminan `doc/page*.tsx` y se
   **elimina el catálogo `Terminacion`** con su FK.

## Decisiones de diseño

### DES-001: Modelo `Liquidacion`

- Requisitos relacionados: `REQ-LIQ-007`, `REQ-LIQ-008`, `REQ-LIQ-017`
- Decisión: tabla nueva con snapshot de cabecera, montos y `payload Json`:

```prisma
model Liquidacion {
  idliquidacion       Int      @id @default(autoincrement())
  estado              String   @default("pendiente") // pendiente | aprobada
  empleado_idempleado Int      @unique
  codigo_empleado     String
  nombre_completo     String
  puesto              String
  salario             Float
  unidad_pago         Int      // 1 = Hora, 2 = Mensual
  fecha_ingreso       String
  fecha_salida        String
  motivo_salida       String
  tipo_preaviso       String
  saldo_vacaciones    Float
  dias_laborados      Int
  promedio_diario     Float
  monto_cesantia      Float
  monto_preaviso      Float
  monto_aguinaldo     Float
  monto_vacaciones    Float
  monto_total         Float
  payload             Json
  fecha_registro      DateTime @default(now())
  empleado            Empleado @relation(fields: [empleado_idempleado], references: [idempleado])
}
```

- Motivo: `@unique` por empleado hace el reemplazo un `upsert` (EDGE-002);
  el snapshot evita joins y permite listar/regenerar PDF aunque el empleado
  cambie de estado.
- Consecuencias: sin histórico (alcance); los datos del payload son
  sensibles y viven en BD.

### DES-002: Server Actions de liquidaciones

- Requisitos relacionados: `REQ-LIQ-007`, `008`, `009`, `011`, `013`
- Decisión: crear `src/app/lib/actions/liquidacion.ts` con `"use server"` y
  `verificarSesion()` (patrón `periodoPago.ts`):
  - `registrarLiquidacion(input)` → upsert pendiente.
  - `listarLiquidaciones(estado)` → lista por estado.
  - `aprobarLiquidacion(id)` → `prisma.$transaction`: `updateMany` con
    `estado: "pendiente"`; si `count !== 1` responde "ya procesada"
    (EDGE-006); si `count === 1` actualiza `Empleado` (`fecha_salida`,
    `activo: false`) y `Persona` (`condicion: "Disponible"`); devuelve
    `payload`.
  - `eliminarLiquidacion(id)` → solo pendiente (EDGE-003).
- Motivo: son operaciones internas de la app; los Route Handlers se
  conservan solo para `/api/carbone` (descarga con consumidor HTTP).
- Consecuencias: el consumidor de las tres pantallas es cliente React.

### DES-003: Días laborados por `unidad_pago`

- Requisitos relacionados: `REQ-LIQ-001`, `002`, `003`
- Decisión: helper `calcularDiasLaborados(fecha_ingreso, fecha_salida,
  unidad_pago, domingosLaborados)` en `src/scripts/tools.ts`:
  - `unidad_pago = 2` → todos los días calendario (EDGE-009: fecha futura
    permitida, el conteo llega hasta ella).
  - `unidad_pago = 1` → totales − (domingos del período − domingos con
    registro en `RegistoPagos`).
- Los domingos con registro se calculan en servidor: `RegistoPagos` entre
  ambas fechas y filtro de día de semana = 0 en JS desde `YYYY-MM-DD` (sin
  riesgo de zona horaria).
- Motivo: P15=a → el total es informativo (columna de la tabla); el
  denominador del `promedioSalarioDiario` sigue siendo `Σ last_day_work` de
  la grilla (REQ-LIQ-003), por lo que los montos no cambian.
- Consecuencias: `serverAction_getLiquidacion` recibe additionally
  `unidad_pago`.

### DES-004: Contrato de errores y validaciones

- Requisitos relacionados: `REQ-LIQ-004`, `005`, `006`
- Decisión: `serverAction_getLiquidacion` retorna
  `Promise<{ok: true, data: CalculoLiquidacion} | {ok: false, error: string}>`.
  Validación en cliente (empleado, `fecha_salida` vacía o <
  `fecha_ingreso`) y en servidor (`Σ last_day_work > 0`). Éxito solo con
  `ok === true`; errores con toast `notify`, sin PDF.
- Motivo: elimina el `catch` silencioso y el `NaN`.
- Consecuencias: único consumidor afectado es la pantalla de Terminaciones.

### DES-005: Pantalla Ver Liquidaciones

- Requisitos relacionados: `REQ-LIQ-008` a `014`, `017`
- Decisión: `src/app/(home)/procesos/ver_liquidaciones/page.tsx`
  (`'use client'`): check de filtro arriba-derecha (inicia pendientes),
  `Table` flowbite con las 15 columnas, columna acciones con `Ver`
  (siempre), `Aprobar` y `Borrar` (solo pendientes), confirmación con
  `ModalYesNo`; tras aprobar → recarga (`router.refresh()`) + descarga PDF.
- Motivo: patrones existentes (reportes con `Table`, `ModalYesNo`).
- Consecuencias: el nombre visible del filtro difiere del check físico en
  pantallas pequeñas (riesgo menor de UX, no bloquea).

### DES-006: PDF compartido

- Requisitos relacionados: `REQ-LIQ-016`, `017`
- Decisión: `src/scripts/pdfLiquidacion.ts` con
  `descargarPDF(payload)` (POST `/api/carbone` + blob + descarga),
  reutilizado por procesar, aprobar y Ver.
- Motivo: la lógica está hoy duplicada inline en la pantalla.
- Consecuencias: si la respuesta no es PDF, se debe mostrar error (evita
  descargar JSON como `reporte.pdf`).

### DES-007: Menú Procesos

- Requisitos relacionados: `REQ-LIQ-015`
- Decisión: `src/components/menu.tsx`, junto a "Terminaciones":
  `<a href="/procesos/ver_liquidaciones">Ver Liquidaciones</a>`.
- Consecuencias: ninguna.

### DES-008: Endurecimiento de `/api/carbone`

- Requisitos relacionados: `REQ-LIQ-N001`, `N002`
- Decisión: verificar cookie `access_token` con `jose` → `401` JSON sin
  sesión; eliminar `console.log(body)`; flujo Carbone sin cambios.
- Motivo: el proxy excluye `/api` y el log expone cédulas/salarios.
- Consecuencias: los consumidores deben enviar la cookie (son la misma
  app/sesión, se cumple automáticamente).

### DES-009: Limpieza y refactor

- Requisitos relacionados: `REQ-LIQ-N003` + trabajo técnico P13
- Decisión:
  - eliminar `doc/page-template.tsx` y `doc/page.tsx` (sin importaciones);
  - eliminar el bloque comentado de `serverAction.ts` (líneas 274-413) y el
    tipo `tablaExtremos` si queda sin uso (verificar antes);
  - extraer las 6 filas repetidas de la pantalla de Terminaciones a
    `src/components/FilaSalario.tsx`.
- Consecuencias: diff amplio en `serverAction.ts`; verificar con `tsc`.

### DES-010: Migración aditiva

- Requisitos relacionados: `REQ-LIQ-007`
- Decisión: `prisma migrate dev --name crear_tabla_liquidacion` (tabla
  nueva + FK). Ejecución sujeta a aprobación independiente (`RISK-003`).
- Recuperación: `DROP TABLE Liquidacion` revierte el cambio.

### DES-011: Eliminación del catálogo `Terminacion`

- Requisitos relacionados: `REQ-LIQ-018`
- Decisión: eliminar `model Terminacion` del esquema y en `Empleado` el
  campo `terminacion_idterminacion`, su relación, índice y FK; migración
  destructiva `DROP TABLE Terminacion` +
  `ALTER TABLE Empleado DROP COLUMN terminacion_idterminacion`. Limpieza de
  referencias en `src/app/api/empleado/route.ts` (líneas 44, 88),
  `src/modelos/modelos.ts` (línea 33) y
  `src/app/(home)/procesos/empleados/page.tsx` (líneas 61, 201). No hay
  vistas SQL que lo referencien (verificado).
- Motivo: D4 (el catálogo nunca se usó), el motivo de salida vive en
  `Liquidacion.motivo_salida` (D6: la "tabla de liquidaciones" es
  `Liquidacion` + pantalla Ver Liquidaciones).
- Consecuencias: irreversible (D5: usuario verificó que la tabla está
  vacía); afecta al payload de creación de empleados.

## Componentes y archivos afectados

| Componente o archivo | Cambio previsto | Requisitos |
|---|---|---|
| `prisma/schema.prisma` | Modelo `Liquidacion` + relación; eliminar `Terminacion` y su FK | `REQ-LIQ-007`, `018` |
| `prisma/migrations/` | Dos migraciones (aditiva y destructiva), aprobación independiente | `REQ-LIQ-007`, `018` |
| `src/app/lib/actions/liquidacion.ts` | Crear (registrar, listar, aprobar, eliminar) | `007`-`013` |
| `src/scripts/tools.ts` | Helper `calcularDiasLaborados` | `001`, `002` |
| `src/controller/serverAction.ts` | Contrato `getLiquidacion`, días laborados, limpieza | `001`-`006` |
| `src/scripts/pdfLiquidacion.ts` | Crear `descargarPDF` | `016`, `017` |
| `src/app/(home)/procesos/liquidacion/page.tsx` | Validaciones, error, registro, PDF | `004`-`007` |
| `src/app/(home)/procesos/ver_liquidaciones/page.tsx` | Crear pantalla | `008`-`014`, `017` |
| `src/components/menu.tsx` | Opción "Ver Liquidaciones" | `015` |
| `src/components/FilaSalario.tsx` | Crear (refactor) | P13 técnico |
| `src/app/api/carbone/route.ts` | Sesión + quitar log | `N001`, `N002` |
| `doc/page-template.tsx`, `doc/page.tsx` | Eliminar | `N003` |
| `src/app/api/empleado/route.ts` | Quitar `terminacion_idterminacion` | `018` |
| `src/modelos/modelos.ts` | Quitar `terminacion_idterminacion` | `018` |
| `src/app/(home)/procesos/empleados/page.tsx` | Quitar `terminacion_idterminacion` | `018` |

## Modelo de datos

- Cambios de esquema: alta de `Liquidacion` (aditiva); baja de `Terminacion`
  y de `Empleado.terminacion_idterminacion` (destructiva).
- Migración: dos pasos, cada uno con aprobación independiente.
- Compatibilidad: la pantalla de contratación deja de enviar un campo que
  ahora no existe (se limpia en la misma etapa).
- Recuperación ante fallos: la aditiva se revierte con `DROP TABLE`; la
  destructiva no tiene reversión automática (la tabla estaba vacía, D5).

## Contratos e interfaces

- `registrarLiquidacion(input)` → `{ok, error?}`; entrada: datos del form
  + cálculo.
- `listarLiquidaciones(estado: "pendiente" | "aprobada")` →
  `{ok, data?: Liquidacion[], error?}`.
- `aprobarLiquidacion(id)` → `{ok, payload?: unknown, error?}`.
- `eliminarLiquidacion(id)` → `{ok, error?}`.
- `serverAction_getLiquidacion(input)` →
  `{ok: true, data: CalculoLiquidacion} | {ok: false, error: string}`;
  consumidor: pantalla de Terminaciones.
- `POST /api/carbone` → PDF binario; `401` JSON sin sesión; consumidor:
  helper `descargarPDF`.
- Errores de negocio: formulario inválido, sin historial, cálculo fallido,
  liquidación ya procesada, liquidación aprobada no borrable.

## Seguridad y privacidad

- Autenticación: cookie `access_token` verificada en server actions y en
  `/api/carbone`.
- Autorización: cualquier sesión (P7); sin roles.
- Validación de entrada: `REQ-LIQ-004`/`005` en cliente y servidor.
- Datos sensibles: sin `console.log` de cuerpos; `payload` solo en BD.
- Registro y auditoría: `fecha_registro` en cada liquidación.

## Alternativas consideradas

| Alternativa | Ventajas | Desventajas | Motivo de descarte |
|---|---|---|---|
| Route Handlers para CRUD de liquidaciones | Consistencia con `/api` actual | Más boilerplate; consumo interno | Server actions más simples (DES-002) |
| Histórico de liquidaciones por empleado | Auditoría completa | Complejidad de UI y reemplazo | Usuario pidió un registro por empleado (P5) |
| Recalcular el PDF en Ver en vez de `payload` | Menos datos en BD | Recálculo costoso y sujeto a cambios futuros | Snapshot garantiza reproducibilidad |
| Mantener catálogo `Terminacion` y mapearlo | Reutiliza tabla existente | Catálogo vacío y sin uso | Usuario pidió eliminarlo (D4) |

## Riesgos y mitigaciones

| Riesgo | Probabilidad | Impacto | Mitigación |
|---|---|---|---|
| `RISK-002` Inconsistencia al aprobar | Media | Alto | `prisma.$transaction` + `updateMany` condicionado |
| `RISK-003` Migración aditiva en entornos existentes | Media | Medio | Aprobación independiente antes de ejecutar |
| `RISK-007` Migración destructiva (`Terminacion`) | Alta (irreversible) | Alto | D5: tabla vacía verificada; aprobación independiente; limpieza de referencias en la misma etapa |
| Cambio de contrato de `serverAction_getLiquidacion` | Alta | Bajo | Único consumidor; `tsc` como verificación |
| Sin suite de pruebas | Alta | Medio | Evidencia estática + manual en `acceptance.md` |
| `pnpm build` bloqueado (Prisma/Typed SQL) | Alta | Medio | Validar con `tsc --noEmit` |

## Estrategia de validación

| Requisito | Tipo de validación | Evidencia esperada |
|---|---|---|
| `REQ-LIQ-001`, `002` | Pruebas de función (casos de fechas) + estática | Resultados de los casos en evidencia |
| `REQ-LIQ-003` | Estática (grep del denominador) | Sin cambios en la fórmula |
| `REQ-LIQ-004`-`006` | Manual en navegador (casos límite) | Toasts de error, sin PDF |
| `REQ-LIQ-007` | Manual + inspección de BD | Registro pendiente y reemplazo |
| `REQ-LIQ-008`-`015` | Manual en navegador | Tabla, filtro, menú, modales |
| `REQ-LIQ-016`, `017` | Manual | 3 descargas de PDF |
| `REQ-LIQ-018` | Estática + `tsc` | 0 referencias, 0 errores |
| `REQ-LIQ-N001`, `N002` | Manual (sin cookie) + grep | `401`, sin logs |
| `REQ-LIQ-N003` | `pnpm exec tsc --noEmit` | 0 errores |

## Despliegue y reversión

- Secuencia: migración aditiva → código → migración destructiva (al final,
  tras verificar referencias limpias).
- Compatibilidad progresiva: la tabla nueva no afecta flujos existentes.
- Reversión: código revertible con git; aditiva con `DROP TABLE`;
  destructiva irreversible (aceptada, D5).

## Aprobación

- Aprobado por: Usuario
- Fecha: 2026-10-14
- Observaciones: D1–D3 aprobados como propuestos; D4 = agregar eliminación
  del catálogo `Terminacion`; D5 = proceder con el borrado (tabla vacía
  verificada); D6 = confirmado.
