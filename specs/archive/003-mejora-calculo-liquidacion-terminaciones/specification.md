# 003 Mejora cálculo y gestión de liquidaciones

## Metadatos

- Estado: Aprobado
- Responsable: Usuario
- Fecha: 2026-10-14
- Especificación relacionada: `plan.md`

## Problema

El proceso de terminación/liquidación de empleados (`/procesos/liquidacion`)
calcula los extremos laborales y genera un PDF, pero presenta deficiencias:

- No calcula los días laborados según la unidad de pago del empleado
  (mensual vs. por hora con domingos no laborados).
- No valida el formulario antes de procesar y puede producir `NaN` cuando el
  empleado no tiene historial de salarios.
- Los errores de `serverAction_getLiquidacion` quedan silenciados y la
  pantalla muestra éxito igualmente.
- El cálculo no se persiste: no queda registro de las liquidaciones, no se
  distingue entre pendientes y aprobadas, y al aprobar no se da de baja al
  empleado ni se libera a la persona para recontratación.
- `POST /api/carbone` no valida sesión y registra el cuerpo completo de la
  petición (datos sensibles) en logs.
- `pnpm exec tsc --noEmit` falla por archivos no importados en `doc/`.
- El código contiene ~130 líneas sin uso y la pantalla repite seis veces el
  bloque JSX de fila de salarios.

## Objetivo

Que el cálculo use la regla de días laborados por `unidad_pago`, que cada
liquidación quede registrada con estado pendiente/aprobada consultable desde
una nueva pantalla, que la aprobación dé de baja al empleado y libere a la
persona, y que el flujo valide sus entradas, gestione errores y proteja el
endpoint de reportes.

## Alcance

### Incluido

- Cálculo de días laborados por `unidad_pago` entre `fecha_ingreso` y
  `fecha_salida` (informativo, `REQ-LIQ-001`, `REQ-LIQ-002`).
- Validaciones de formulario y manejo de errores (`REQ-LIQ-004`,
  `REQ-LIQ-005`, `REQ-LIQ-006`).
- Tabla nueva de liquidaciones: un registro por empleado con reemplazo
  (`REQ-LIQ-007`).
- Pantalla "Ver Liquidaciones" con menú, columnas, filtro y acciones
  (`REQ-LIQ-008` a `REQ-LIQ-015`).
- Aprobación con transacción de baja y liberación de la persona
  (`REQ-LIQ-011`, `REQ-LIQ-016`).
- PDF al procesar, al aprobar y mediante el botón Ver (`REQ-LIQ-016`,
  `REQ-LIQ-017`).
- Endurecimiento de `/api/carbone` (`REQ-LIQ-N001`, `REQ-LIQ-N002`).
- Eliminación de `doc/page-template.tsx` y `doc/page.tsx`
  (`REQ-LIQ-N003`).
- Eliminación del catálogo `Terminacion` y su FK en `Empleado`
  (`REQ-LIQ-018`).
- Limpieza de código muerto en `serverAction.ts` y extracción del componente
  de filas de salarios (trabajo técnico, `TASK` justificada).

### Excluido

- Cálculo del aguinaldo: la fórmula actual `Σ(salarios marcados)/12` se
  considera correcta y no se modifica (`BR-009`).
- Regla de días de la planilla CCSS.
- Histórico de liquidaciones por empleado: solo se conserva la más reciente.
- Plantilla Carbone `REPORT_ID` y contenido del PDF.
- Bloqueo preexistente de `pnpm build` por Prisma/Typed SQL.

## Actores

| Actor | Necesidad o responsabilidad |
|---|---|
| Usuario con sesión | Procesa terminaciones, consulta, aprueba y borra liquidaciones |
| Sistema | Calcula extremos, persiste liquidaciones, da de baja empleados y libera personas |

## Supuestos y restricciones

- `unidad_pago`: 1 = Hora, 2 = Monto Mensual.
- La búsqueda de empleados a liquidar solo muestra empleados con
  `activo = 1` (`vista_empleado.sql`), por lo que un empleado aprobado
  (inactivo) no vuelve a aparecer.
- Cualquier usuario con sesión puede aprobar o borrar (no existen roles).
- Los días de la grilla de 6 salarios siguen viniendo de `RegistoPagos` y
  son el denominador del `promedioSalarioDiario` (los montos no cambian por
  esta especificación).
- La creación de la tabla nueva requiere migración de Prisma con aprobación
  independiente.

## Dependencias

- Carbone API (`CARBONE_API_KEY`) para la generación del PDF.
- Sesión existente de la aplicación (cookie/JWT) para proteger
  `/api/carbone`.

## Requisitos funcionales

### REQ-LIQ-001: Días laborados mensual (informativo)

- Patrón EARS: Dirigido por evento
- Prioridad: Obligatorio
- Requisito: Cuando un usuario procese la terminación de un empleado con
  `unidad_pago = 2`, el sistema deberá calcular los días laborados entre
  `fecha_ingreso` y `fecha_salida` contando todos los días calendario,
  incluidos los domingos.
- Justificación: El mes calendario completo es la base del pago mensual
  (P1=B, P15=a: valor informativo mostrado en Ver Liquidaciones).
- Dependencias: Ninguna.
- Criterios relacionados: `AC-001`
- Estado: Aprobado

### REQ-LIQ-002: Días laborados por hora sin domingos no laborados

- Patrón EARS: Dirigido por evento
- Prioridad: Obligatorio
- Requisito: Cuando un usuario procese la terminación de un empleado con
  `unidad_pago = 1`, el sistema deberá calcular los días laborados entre
  `fecha_ingreso` y `fecha_salida` excluyendo los domingos que no tengan
  horas laboradas registradas del empleado.
- Justificación: P16; los domingos con registro de horas sí se cuentan.
- Dependencias: Ninguna.
- Criterios relacionados: `AC-002`
- Estado: Aprobado

### REQ-LIQ-003: Días de la grilla de salarios sin cambios

- Patrón EARS: Ubicuo
- Prioridad: Obligatorio
- Requisito: El sistema deberá conservar los días laborados de cada mes de
  la grilla de últimos 6 salarios calculados a partir de `RegistoPagos`, y
  utilizar la suma de esos días como denominador del `promedioSalarioDiario`.
- Justificación: P2 y P15=a; los montos no cambian por esta especificación.
- Dependencias: Ninguna.
- Criterios relacionados: `AC-003`
- Estado: Aprobado

### REQ-LIQ-004: Validación del formulario

- Patrón EARS: Comportamiento no deseado
- Prioridad: Obligatorio
- Requisito: Si el formulario de terminación no tiene empleado seleccionado,
  o `fecha_salida` está vacía o es anterior a `fecha_ingreso`, el sistema
  deberá impedir el cálculo e indicar el campo inválido.
- Justificación: Hoy se procesa sin validación; se permite `fecha_salida`
  futura según indicación del usuario.
- Dependencias: Ninguna.
- Criterios relacionados: `AC-004`
- Estado: Aprobado

### REQ-LIQ-005: Historial de salarios insuficiente

- Patrón EARS: Comportamiento no deseado
- Prioridad: Obligatorio
- Requisito: Si la grilla de salarios no acumula días laborados, el sistema
  deberá impedir el cálculo e indicar que no existe historial de salarios.
- Justificación: Evita la división por cero que produce `NaN`.
- Dependencias: Ninguna.
- Criterios relacionados: `AC-005`
- Estado: Aprobado

### REQ-LIQ-006: Error del cálculo

- Patrón EARS: Comportamiento no deseado
- Prioridad: Obligatorio
- Requisito: Si `serverAction_getLiquidacion` falla, la pantalla deberá
  mostrar un mensaje de error y no deberá descargar el PDF ni mostrar el
  mensaje de éxito.
- Justificación: Hoy el error queda silenciado.
- Dependencias: Ninguna.
- Criterios relacionados: `AC-006`
- Estado: Aprobado

### REQ-LIQ-007: Registro de la liquidación

- Patrón EARS: Dirigido por evento
- Prioridad: Obligatorio
- Requisito: Cuando el cálculo finalice correctamente, el sistema deberá
  registrar la liquidación con estado `pendiente`, incluyendo los datos de
  cabecera, los montos y los días laborados; si ya existe una liquidación
  para ese empleado, el nuevo registro deberá reemplazar al anterior.
- Justificación: Un cálculo por empleado, sin histórico (P5).
- Dependencias: `REQ-LIQ-001`, `REQ-LIQ-002`.
- Criterios relacionados: `AC-007`
- Estado: Aprobado

### REQ-LIQ-008: Pantalla Ver Liquidaciones

- Patrón EARS: Dirigido por evento
- Prioridad: Obligatorio
- Requisito: Cuando un usuario abra "Ver Liquidaciones", el sistema deberá
  mostrar una tabla con las columnas: número de empleado, nombre, puesto,
  salario mensual o por hora, fecha ingreso, fecha salida, días laborados,
  días vacaciones, modo de liquidación (motivo de salida), monto de
  cesantía, monto de preaviso, monto de aguinaldo, monto de vacaciones y
  acciones.
- Justificación: Solicitud explícita; P20 define el modo de liquidación como
  motivo de salida.
- Dependencias: `REQ-LIQ-007`.
- Criterios relacionados: `AC-008`
- Estado: Aprobado

### REQ-LIQ-009: Filtro pendientes/aprobadas

- Patrón EARS: Dirigido por evento
- Prioridad: Obligatorio
- Requisito: La pantalla Ver Liquidaciones deberá incluir un check en la
  esquina superior derecha que alterne el filtro entre pendientes y
  aprobadas, iniciando en pendientes.
- Justificación: P9.
- Dependencias: `REQ-LIQ-008`.
- Criterios relacionados: `AC-009`
- Estado: Aprobado

### REQ-LIQ-010: Acciones por fila

- Patrón EARS: Ubicuo
- Prioridad: Obligatorio
- Requisito: Cada fila de liquidación pendiente deberá mostrar en la columna
  de acciones los botones Ver, Aprobar y Borrar, y cada fila aprobada deberá
  mostrar únicamente el botón Ver.
- Justificación: Aprobar y Borrar solo existen en pendientes; Ver está en
  todos los casos (P18).
- Dependencias: `REQ-LIQ-008`.
- Criterios relacionados: `AC-010`
- Estado: Aprobado

### REQ-LIQ-011: Aprobación con confirmación

- Patrón EARS: Dirigido por evento
- Prioridad: Obligatorio
- Requisito: Cuando un usuario active Aprobar y confirme en el modal, el
  sistema deberá guardar la liquidación como `aprobada` y, en una misma
  transacción, actualizar `Empleado.fecha_salida`, `Empleado.activo = false`
  y `Persona.condicion = "Disponible"`.
- Justificación: Baja del empleado y liberación para recontratación
  atómica (`RISK-002`); P20=a: la baja ocurre solo al aprobar.
- Dependencias: `REQ-LIQ-007`.
- Criterios relacionados: `AC-011`
- Estado: Aprobado

### REQ-LIQ-012: Cancelación del modal

- Patrón EARS: Dirigido por evento
- Prioridad: Obligatorio
- Requisito: Si el usuario cancela un modal de confirmación, el sistema
  deberá cerrarlo sin modificar ningún dato.
- Justificación: Sin efectos por cancelación.
- Dependencias: Ninguna.
- Criterios relacionados: `AC-012`
- Estado: Aprobado

### REQ-LIQ-013: Borrado con confirmación

- Patrón EARS: Dirigido por evento
- Prioridad: Obligatorio
- Requisito: Cuando un usuario active Borrar en una liquidación pendiente y
  confirme en el modal, el sistema deberá eliminar el registro; si la
  liquidación está aprobada, el sistema deberá impedir el borrado.
- Justificación: Solo se borran pendientes.
- Dependencias: `REQ-LIQ-010`.
- Criterios relacionados: `AC-013`
- Estado: Aprobado

### REQ-LIQ-014: Refresco tras aprobar

- Patrón EARS: Dirigido por evento
- Prioridad: Obligatorio
- Requisito: Cuando una liquidación sea aprobada con el filtro en
  pendientes, el sistema deberá dejar de mostrarla en la tabla.
- Justificación: Solicitud explícita.
- Dependencias: `REQ-LIQ-009`, `REQ-LIQ-011`.
- Criterios relacionados: `AC-014`
- Estado: Aprobado

### REQ-LIQ-015: Opción de menú

- Patrón EARS: Dirigido por evento
- Prioridad: Obligatorio
- Requisito: Cuando un usuario abra el menú Procesos, el sistema deberá
  mostrar la opción "Ver Liquidaciones" que enlace a la pantalla
  correspondiente.
- Justificación: Solicitud explícita.
- Dependencias: Ninguna.
- Criterios relacionados: `AC-015`
- Estado: Aprobado

### REQ-LIQ-016: PDF al procesar y al aprobar

- Patrón EARS: Dirigido por evento
- Prioridad: Obligatorio
- Requisito: Cuando el cálculo de una terminación finalice correctamente, y
  cuando una liquidación sea aprobada, el sistema deberá generar y
  descargar el PDF correspondiente.
- Justificación: P18 (ambos momentos). La baja de `Empleado` y `Persona`
  asociada a la aprobación está definida en `REQ-LIQ-011` (P20=a).
- Dependencias: `REQ-LIQ-007`, `REQ-LIQ-011`.
- Criterios relacionados: `AC-016`
- Estado: Aprobado

### REQ-LIQ-017: Botón Ver

- Patrón EARS: Dirigido por evento
- Prioridad: Obligatorio
- Requisito: Cuando un usuario active el botón Ver en una fila, el sistema
  deberá generar y descargar el PDF de esa liquidación.
- Justificación: P18; permite consultar el reporte de cualquier liquidación
  registrada.
- Dependencias: `REQ-LIQ-007`, `REQ-LIQ-010`.
- Criterios relacionados: `AC-017`
- Estado: Aprobado

### REQ-LIQ-018: Eliminación del catálogo Terminacion

- Patrón EARS: Ubicuo
- Prioridad: Obligatorio
- Requisito: El sistema deberá eliminar el catálogo `Terminacion` y su
  asociación con `Empleado` (`terminacion_idterminacion`), sin dejar
  referencias en el código.
- Justificación: D4; el catálogo no tenía filas ni uso, y el motivo de
  salida se conserva en `Liquidacion.motivo_salida` (D6).
- Dependencias: Ninguna.
- Criterios relacionados: `AC-021`
- Estado: Aprobado

## Requisitos no funcionales

### REQ-LIQ-N001: Sesión en `/api/carbone`

- Patrón EARS: Ubicuo
- Categoría: Seguridad
- Requisito: Toda petición a `POST /api/carbone` sin sesión válida deberá
  recibir respuesta `401`.
- Métrica o límite: 100% de peticiones sin cookie de sesión rechazadas.
- Criterios relacionados: `AC-018`

### REQ-LIQ-N002: Sin registro de cuerpos sensibles

- Patrón EARS: Ubicuo
- Categoría: Seguridad
- Requisito: `/api/carbone` no deberá registrar el cuerpo de la petición en
  logs.
- Métrica o límite: 0 líneas de log con cédula, nombre o salarios.
- Criterios relacionados: `AC-019`

### REQ-LIQ-N003: Compilación TypeScript

- Patrón EARS: Ubicuo
- Categoría: Mantenibilidad
- Requisito: `pnpm exec tsc --noEmit` deberá finalizar sin errores tras la
  eliminación de `doc/page-template.tsx` y `doc/page.tsx`.
- Métrica o límite: 0 errores.
- Criterios relacionados: `AC-020`

## Reglas de negocio

| ID | Regla | Fuente |
|---|---|---|
| `BR-001` | `unidad_pago = 2` → todos los días calendario; `unidad_pago = 1` → sin domingos salvo los registrados | P1, P16 |
| `BR-002` | Días de la grilla de 6 meses: `RegistoPagos`; siguen siendo el denominador del promedio | P2, P15=a |
| `BR-003` | Un registro de liquidación por empleado (reemplazo) | P5 |
| `BR-004` | Solo empleados `activo = 1` aparecen en la búsqueda; al aprobar pasa a inactivo | P6, `vista_empleado` |
| `BR-005` | Aprobada → `Empleado.activo = false`, `fecha_salida` registrada, `Persona.condicion = "Disponible"` (solo al aprobar) | P20=a |
| `BR-006` | Aprobada no borrable; pendiente borrable con confirmación | Usuario |
| `BR-007` | Cualquier usuario con sesión puede aprobar o borrar | P7 |
| `BR-008` | Cesantía solo con motivo 1 o 5; preaviso solo con tipo 1 (sin cambios) | Flujo actual |
| `BR-009` | Aguinaldo: fórmula actual `Σ(marcados)/12` correcta, sin modificaciones | P17 |

## Casos límite y errores

| ID | Condición | Respuesta esperada | Requisito |
|---|---|---|---|
| `EDGE-001` | Sin días laborados en la grilla | Rechazo con mensaje, sin `NaN` | `REQ-LIQ-005` |
| `EDGE-002` | Ya existe liquidación pendiente del empleado | Reemplazo del registro | `REQ-LIQ-007` |
| `EDGE-003` | Borrado de una aprobada | Impedido | `REQ-LIQ-013` |
| `EDGE-004` | `fecha_salida` vacía o anterior a `fecha_ingreso` | Rechazo indicando el campo | `REQ-LIQ-004` |
| `EDGE-005` | Error en la server action | Mensaje de error, sin PDF ni éxito | `REQ-LIQ-006` |
| `EDGE-006` | Dos aprobaciones simultáneas | Transacción atómica | `REQ-LIQ-011` |
| `EDGE-007` | Domingo dentro del período con horas registradas | Se cuenta como día laborado | `REQ-LIQ-002` |
| `EDGE-008` | Empleado sin registros de horas en domingos | Todos los domingos quedan excluidos | `REQ-LIQ-002` |
| `EDGE-009` | `fecha_salida` futura | Permitida; el conteo llega hasta esa fecha | `REQ-LIQ-004` |
| `EDGE-010` | Empleado con liquidación aprobada intenta reliquidarse | No aparece en la búsqueda (inactivo) | `BR-004` |

## Datos y privacidad

- Datos procesados: identificación personal, salarios, montos de liquidación.
- Clasificación: sensible, nivel restringido.
- Retención: un registro de liquidación por empleado (reemplazo).
- Controles requeridos: sesión obligatoria en `/api/carbone`, sin logs de
  cuerpos de petición, datos ficticios en documentación.

## Preguntas abiertas

No hay preguntas abiertas para esta etapa. Resueltas:
- **P15** = (a) días informativos, promedio con grilla.
- **P16** = excluir todos los domingos sin horas registradas.
- **P17** = fórmula de aguinaldo sin cambios.
- **P18** = PDF al procesar y al aprobar + botón Ver.
- **P19** = eliminar `doc/page-template.tsx` y `doc/page.tsx`.
- **P20** = (a) la baja en `Empleado`/`Persona` ocurre solo al aprobar.

## Matriz de trazabilidad

| Requisito | Diseño | Tarea | Criterio | Estado |
|---|---|---|---|---|
| `REQ-LIQ-001` | `DES-003` | Completada | `AC-001` | Aprobado |
| `REQ-LIQ-002` | `DES-003` | Completada | `AC-002` | Aprobado |
| `REQ-LIQ-003` | `DES-003` | Completada | `AC-003` | Aprobado |
| `REQ-LIQ-004` | `DES-004` | Completada | `AC-004` | Aprobado |
| `REQ-LIQ-005` | `DES-004` | Completada | `AC-005` | Aprobado |
| `REQ-LIQ-006` | `DES-004` | Completada | `AC-006` | Aprobado |
| `REQ-LIQ-007` | `DES-001`, `DES-002` | Completada | `AC-007` | Aprobado |
| `REQ-LIQ-008` | `DES-005` | Completada | `AC-008` | Aprobado |
| `REQ-LIQ-009` | `DES-005` | Completada | `AC-009` | Aprobado |
| `REQ-LIQ-010` | `DES-005` | Completada | `AC-010` | Aprobado |
| `REQ-LIQ-011` | `DES-002` | Completada | `AC-011` | Aprobado |
| `REQ-LIQ-012` | `DES-005` | Completada | `AC-012` | Aprobado |
| `REQ-LIQ-013` | `DES-002` | Completada | `AC-013` | Aprobado |
| `REQ-LIQ-014` | `DES-005` | Completada | `AC-014` | Aprobado |
| `REQ-LIQ-015` | `DES-007` | Completada | `AC-015` | Aprobado |
| `REQ-LIQ-016` | `DES-006` | Completada | `AC-016` | Aprobado |
| `REQ-LIQ-017` | `DES-005`, `DES-006` | Completada | `AC-017` | Aprobado |
| `REQ-LIQ-018` | `DES-011` | Completada | `AC-021` | Aprobado |
| `REQ-LIQ-N001` | `DES-008` | Completada | `AC-018` | Aprobado |
| `REQ-LIQ-N002` | `DES-008` | Completada | `AC-019` | Aprobado |
| `REQ-LIQ-N003` | `DES-009` | Completada | `AC-020` | Aprobado |

## Aprobación

- Aprobado por: Usuario
- Fecha: 2026-10-14
- Observaciones: Versión ajustada con correcciones a `REQ-LIQ-004` (fecha
  futura permitida), `REQ-LIQ-010` (Ver en todas las filas; Aprobar y
  Borrar solo en pendientes), respuestas P15–P20 y alta de `REQ-LIQ-018`
  (eliminación del catálogo `Terminacion`, D4/D5/D6).
