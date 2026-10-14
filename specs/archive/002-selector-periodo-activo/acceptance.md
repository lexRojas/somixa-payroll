# Aceptación: 002 Selector global de periodo activo

## Metadatos

- Estado: Aceptada
- Tipo: Funcional y transversal
- Responsable: Usuario
- Fecha: 2026-10-14
- Tareas relacionadas: `tasks.md`

## Plan de pruebas

| ID | Prueba | Datos | Resultado esperado | Criterio |
|---|---|---|---|---|
| `TEST-001` | Carga del selector | Periodos existentes | Se muestran todos los periodos ordenados del más antiguo al más nuevo. | `AC-001` |
| `TEST-002` | Formato de opciones | Periodo con fechas conocidas | Cada opción muestra `ID - DD/MM/YYYY al DD/MM/YYYY`. | `AC-002` |
| `TEST-003` | Preselección | Periodo con `abierto = true` | El periodo activo aparece seleccionado. | `AC-003` |
| `TEST-004` | Sin periodo activo (opcional) | Todos `abierto = false` | Aparece `Seleccione un periodo` y no se activa nada. | `AC-004` |
| `TEST-005` | Cambio exitoso | Seleccionar otro periodo | Los demás quedan inactivos y el elegido activo. | `AC-005` |
| `TEST-006` | Fallo de activación | Revisión de código si no es reproducible | La transacción revierte, el periodo anterior permanece activo y se muestra `No fue posible cambiar el periodo activo`. | `AC-006` |
| `TEST-007` | Refresco de interfaz | Tras cambio exitoso | El footer y componentes de servidor reflejan el nuevo periodo. | `AC-007` |
| `TEST-008` | Persistencia | Recargar la página | La selección coincide con el periodo activo almacenado. | `AC-003`, `AC-007` |
| `TEST-009` | Sin cambios colaterales | Revisión de diff | No cambian cálculos, catálogos ni esquema. | `AC-008` |

## Validaciones estáticas

- `pnpm exec tsc --noEmit` — se espera únicamente el error preexistente de `doc/page-template.tsx`.
- `pnpm lint` — sin errores nuevos introducidos por esta especificación.

## Riesgos de las pruebas

- `TEST-005` y `TEST-007` cambian el periodo activo real de la base de datos de desarrollo; es reversible reactivando el periodo original, que se registrará antes de la prueba.
- `TEST-004` y `TEST-006` se cubrirán mediante revisión de código cuando no sean reproducibles sin alterar datos.

## Criterios de aceptación finales

- Todos los criterios `AC-001` a `AC-008` verificados o con limitación documentada.
- Sin regresiones en pantallas existentes.
- Sin cambios de esquema ni migraciones.

## Decisiones de la etapa

- **P1: A** — Ejecutar `TEST-005` y `TEST-007` en la base de datos de desarrollo, registrando el periodo original para poder revertirlo.
- **P2: A** — Verificación por revisión de código para `TEST-004` y `TEST-006` cuando no sean reproducibles sin alterar datos.

## Preguntas abiertas

No hay preguntas abiertas para esta etapa.

## Evidencia de ejecución

Fecha: 2026-10-14. Entorno: `http://localhost:3000/` con sesión autenticada.

| Prueba | Resultado | Evidencia |
|---|---|---|
| `TEST-001` | Aprobado | 155 periodos mostrados ordenados ascendentemente, de `PLA0125` (27/12/2024) a `PLA5227` (24/12/2027). |
| `TEST-002` | Aprobado | Formato observado exacto, por ejemplo `PLA3926 - 25/09/2026 al 01/10/2026`. |
| `TEST-003` | Aprobado | `PLA3926` aparecía preseleccionado como periodo activo inicial. |
| `TEST-004` | Limitado | Sin periodo activo no reproducible sin alterar datos; comportamiento verificado por revisión de código (placeholder `Seleccione un periodo` sin activación automática). |
| `TEST-005` | Aprobado | Selección de `PLA4026` desde `PLA3926` completada sin error; persistencia tras recarga confirma un único periodo activo y que es el seleccionado. Periodo original registrado y revertido. |
| `TEST-006` | Limitado | Fallo no reproducible sin forzar errores; verificado por revisión de código (`prisma.$transaction` revierte, la acción devuelve `ok: false` y el componente restaura el valor anterior y muestra `No fue posible cambiar el periodo activo`). |
| `TEST-007` | Aprobado | Tras el cambio, el estado del servidor reflejó `PLA4026` como activo. |
| `TEST-008` | Aprobado | Recarga completa de la página mantiene `PLA4026` seleccionado; tras revertir, mantiene `PLA3926`. |
| `TEST-009` | Aprobado | `git status` muestra solo `src/components/InfoPeriodo.tsx`, `src/components/SelectorPeriodo.tsx`, `src/app/lib/actions/periodoPago.ts` y `specs/active/002-selector-periodo-activo/`; sin cambios de esquema ni cálculos. |

- Sin errores de consola del navegador durante las pruebas.
- Base de datos restaurada al periodo original `PLA3926` después de las pruebas.

## Aceptación final

- Aceptada por: Usuario
- Fecha: 2026-10-14
- Observaciones: Especificación aceptada con `TEST-004` y `TEST-006` cubiertos
  por revisión de código; base de datos restaurada al periodo original.

## Aprobación

- Aprobado por: Usuario
- Fecha: 2026-10-14
- Observaciones: Plan de pruebas y aceptación aprobado con las opciones recomendadas.
