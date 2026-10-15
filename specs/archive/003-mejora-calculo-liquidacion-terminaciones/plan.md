# Plan inicial: 003 Mejora cálculo y gestión de liquidaciones

## Metadatos

- Estado: Aprobado
- Tipo: Funcional (incluye tareas técnicas)
- Responsable: Usuario
- Fecha: 2026-10-14

## Solicitud original

Mejorar el proceso de terminación/liquidación de empleados:

1. Calcular los días laborados según `unidad_pago` del empleado: si es 2
   (Monto Mensual) se cuentan todos los días del período; si es 1 (Hora) los
   días no incluyen los domingos (DES).
2. Persistir cada cálculo de liquidación en una tabla nueva, un registro por
   empleado; un nuevo cálculo reemplaza al anterior.
3. Crear la pantalla "Ver Liquidaciones" con opción en el menú de Procesos,
   filtro de pendientes/aprobadas, aprobación y borrado con confirmación, y
   ajuste de `Empleado` y `Persona` al aprobar.
4. Corregir validaciones y manejo de errores del flujo actual.
5. Endurecer `POST /api/carbone`.
6. Eliminar `doc/page-template.tsx` y `doc/page.tsx` para limpiar el error
   de `tsc`.
7. Limpiar código muerto y extraer el componente de filas de salarios.
8. Generar el PDF al procesar, al aprobar y mediante un botón "Ver" en la
   tabla de liquidaciones.

## Objetivo preliminar

Que el cálculo de liquidación use días laborados según la unidad de pago, que
cada cálculo quede persistido con estado pendiente/aprobada, que la aprobación
dé de baja al empleado y libere a la persona para recontratación, y que el
flujo valide sus entradas y errores antes de generar el PDF.

## Alcance preliminar

### Incluido

- Cálculo de días laborados por `unidad_pago` (P1: desde `fecha_ingreso`
  hasta `fecha_salida`; P2: los meses de la grilla mantienen los días de
  `RegistoPagos`; P16: se excluyen los domingos sin horas registradas; P15=a:
  el total es informativo y no altera el promedio salarial).
- Validaciones de entrada y eliminación del `NaN` del promedio diario.
- Propagación de errores de `serverAction_getLiquidacion` a la interfaz.
- Tabla nueva de liquidaciones con estado pendiente/aprobada, un registro por
  empleado (reemplazo por upsert, sin histórico).
- Pantalla "Ver Liquidaciones" + entrada en menú Procesos, con columnas:
  número de empleado, nombre, puesto, salario mensual o por hora, fecha
  ingreso, fecha salida, días laborados, días vacaciones, modo de liquidación
  y montos de cesantía, preaviso, aguinaldo y vacaciones.
- Check de filtro pendientes/aprobadas en la esquina superior derecha.
- Botón Aprobar con modal de confirmación; solo para usuarios con sesión
  (P7: cualquier usuario).
- Botón Borrar con modal de confirmación, solo para pendientes; las
  aprobadas no se pueden borrar.
- Botón Ver en todas las filas para descargar el PDF de la liquidación.
- PDF al procesar y al aprobar.
- Al aprobar, en transacción: liquidación `aprobada`,
  `Empleado.fecha_salida`, `Empleado.activo = false` y
  `Persona.condicion = "Disponible"` (P20=a: la baja solo al aprobar).
- `POST /api/carbone`: quitar `console.log(body)` y validar sesión.
- Eliminar `doc/page-template.tsx` y `doc/page.tsx` (P19).
- Eliminar el catálogo `Terminacion` y su FK `Empleado.terminacion_idterminacion`
  (D4/D5/D6: tabla vacía verificada; `REQ-LIQ-018`).
- Limpieza: código muerto de `serverAction.ts` y extracción del componente de
  filas de salarios (P13: en esta misma especificación).

### Excluido

- Cálculo del aguinaldo (P17: fórmula actual `Σ(marcados)/12` correcta, sin
  modificaciones).
- Regla de días de la planilla CCSS (P4: fuera de alcance).
- Migración del bloqueo `pnpm build` por Prisma/Typed SQL preexistente.
- Cambios en la plantilla Carbone `REPORT_ID` ni en el contenido del PDF.
- Histórico de liquidaciones anteriores por empleado (solo se conserva la
  más reciente, P5).

## Contexto por investigar

| Área o archivo | Motivo | Tipo de acceso |
|---|---|---|
| `src/app/(home)/procesos/liquidacion/page.tsx` | Flujo actual de cálculo y PDF | Solo lectura |
| `src/controller/serverAction.ts` | `serverAction_getLiquidacion`, `serverAction_getLastSalaries`, código muerto | Solo lectura |
| `src/components/menu.tsx` | Entrada de menú Procesos | Solo lectura |
| `src/components/ModalEmpleados.tsx`, `src/components/ModalPersonasDisponibles.tsx` | Patrón de modales y filtros existentes | Solo lectura |
| `src/app/api/carbone/route.ts` | Endpoint a endurecer | Solo lectura |
| `prisma/schema.prisma` | Modelos `Empleado`, `Persona`, `ExtremosLaborales`; modelo nuevo | Solo lectura (edición en implementación) |
| `prisma/sql/vista_empleado.sql` | Búsqueda de empleados (filtra `activo = 1`) | Solo lectura |
| `doc/page-template.tsx` | Eliminación | Solo lectura previa |

## Etapas propuestas

| Orden | Etapa | Entregable | Condición de salida |
|---|---|---|---|
| 1 | Plan | `plan.md` | Plan aprobado |
| 2 | Requisitos | `specification.md` | Requisitos EARS aprobados |
| 3 | Diseño | `design.md` | Diseño aprobado |
| 4 | Tareas | `tasks.md` | Tareas aprobadas |
| 5 | Pruebas | `acceptance.md` | Plan de pruebas aprobado |
| 6 | Preparación | Resumen en pantalla | Sin bloqueos abiertos |

## Supuestos

- `unidad_pago`: 1 = Hora, 2 = Monto Mensual.
- La búsqueda de empleados a liquidar solo muestra empleados con
  `activo = 1` (ya lo garantiza `vista_empleado`), por lo que al aprobar una
  liquidación el empleado deja de aparecer y no puede volver a liquidarse
  (P6).
- `Persona.condicion = "Disponible"` es la condición que el flujo de
  contratación (`api/empleado/route.ts`) exige para recontratar.
- La aprobación y el borrado aplican a cualquier usuario autenticado (P7).
- No existe control de roles en el proyecto.
- La creación de la tabla nueva requiere migración de Prisma con aprobación
  independiente en la etapa de implementación.

## Riesgos iniciales

| ID | Riesgo | Impacto | Tratamiento propuesto |
|---|---|---|---|
| `RISK-001` | La nueva regla de días altera el `promedioSalarioDiario` y por tanto los montos | Montos distintos a los actuales | Confirmar el uso exacto de los días en la etapa de requisitos y documentarlo |
| `RISK-002` | Aprobar modifica tres tablas (liquidación, empleado, persona) | Inconsistencia si falla a mitad | `prisma.$transaction` en la aprobación |
| `RISK-003` | Migración de esquema nueva | Cambio de datos en entornos existentes | Aprobación independiente antes de ejecutar la migración |
| `RISK-004` | Sin suite de pruebas automatizadas | Evidencia limitada | Validación estática + manual registrada en `acceptance.md` |
| `RISK-005` | `pnpm build` bloqueado por Prisma/Typed SQL preexistente | No se puede validar con build completo | Usar `pnpm exec tsc --noEmit` (quedará limpio tras eliminar `doc/page-template.tsx`) |
| `RISK-006` | Eliminar archivos de `doc/` puede romper referencias | Error de compilación | Verificado: `doc/page-template.tsx` no se importa en ningún código |
| `RISK-007` | Migración destructiva: `DROP TABLE Terminacion` y columna `terminacion_idterminacion` | Irreversible; rompe la creación de empleados si quedan referencias | D5: tabla vacía verificada; limpieza de referencias en la misma etapa; aprobación independiente antes de ejecutar |

## Preguntas abiertas

Respuestas del usuario en la aprobación de la etapa:

- **P1.** Período de los días laborados: **B**, desde `fecha_ingreso` hasta
  `fecha_salida`.
- **P2.** Meses de la grilla: **se mantienen** los días de `RegistoPagos`.
- **P3.** Exclusión: **solo domingos** durante todo el período (confirmado
  en P16: todos los domingos sin horas registradas).
- **P4.** Planilla CCSS: **fuera de alcance**.
- **P5.** Tabla con `empleado_idempleado` único y estado pendiente/aprobada:
  **confirmado**.
- **P6.** Reliquidación: **no aplica** porque la búsqueda solo muestra
  empleados activos y al aprobar el empleado pasa a inactivo.
- **P7.** Aprobar y borrar: **cualquier usuario** con sesión.
- **P8.** Modo de liquidación y días vacaciones: **confirmado**.
- **P9.** Filtro inicial pendientes, alterna a aprobadas: **confirmado**.
- **P10.** Lista de validaciones antes de procesar: **confirmada**.
- **P11.** Endurecer `/api/carbone` (quitar log y validar sesión): **sí**.
- **P12.** Eliminar `doc/page-template.tsx`: **sí**.
- **P13.** Limpieza (código muerto + componente de filas): **en esta spec**.
- **P14.** Corrección del aguinaldo: resuelto en P17 → **sin cambios**,
  fuera de alcance.

Respuestas adicionales registradas en la etapa de requisitos:

- **P15.** = (a) los días laborados totales son informativos; el promedio
  salarial sigue usando los días de la grilla.
- **P16.** = se excluyen todos los domingos sin horas registradas.
- **P17.** = fórmula de aguinaldo actual correcta, sin modificaciones.
- **P18.** = PDF al procesar y al aprobar, más botón "Ver" en la tabla.
- **P19.** = eliminar `doc/page-template.tsx` y `doc/page.tsx`.
- **P20.** = (a) la baja en `Empleado`/`Persona` ocurre solo al aprobar.

No quedan preguntas abiertas para esta etapa.

## Aprobación

- Aprobado por: Usuario
- Fecha: 2026-10-14
- Observaciones: Aprobación dada en pantalla con respuestas P1–P14.
