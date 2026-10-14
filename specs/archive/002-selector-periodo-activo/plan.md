# Plan inicial: 002 Selector global de periodo activo

## Metadatos

- Estado: Aprobado
- Tipo: Funcional y transversal
- Responsable: Usuario
- Fecha: 2026-10-14

## Solicitud original

Convertir `InfoPeriodo.tsx`, utilizado por el layout principal, en un selector
de los periodos existentes. El selector debe iniciar en el periodo activo,
presentar cada periodo con su identificador y rango de fechas, y fijar como
activo el periodo elegido.

## Objetivo preliminar

Permitir consultar y cambiar el periodo de pago activo global desde cualquier
página del grupo principal, manteniendo siempre un único periodo activo.

## Alcance preliminar

### Incluido

- Convertir la información del periodo activo en una interfaz interactiva.
- Consultar todos los periodos de pago existentes.
- Ordenar periodos de forma ascendente, del más antiguo al más nuevo.
- Preseleccionar el periodo persistido como activo.
- Formatear cada opción como `ID - DD/MM/YYYY al DD/MM/YYYY`.
- Activar el periodo seleccionado y desactivar todos los demás.
- Ejecutar la actualización como una operación transaccional.
- Mostrar estado de procesamiento y resultado de la operación.
- Restaurar el periodo anterior si la operación falla.
- Actualizar la interfaz después de un cambio exitoso.

### Excluido

- Crear, editar o eliminar periodos.
- Cambiar el esquema Prisma o ejecutar migraciones.
- Modificar el catálogo existente de periodos.
- Eliminar la pantalla de fijar periodo planillas.
- Cambiar cálculos, asistencia, deducciones o planillas.

## Contexto por investigar

| Área o archivo | Motivo | Tipo de acceso |
|---|---|---|
| `src/components/InfoPeriodo.tsx` | Componente actual del periodo activo. | Solo lectura |
| `src/app/(home)/layout.tsx` | Ubicación del componente en el footer. | Solo lectura |
| `src/app/lib/prisma.ts` | Cliente Prisma utilizado por componentes de servidor. | Solo lectura |
| `src/scripts/tools.ts` | Formateador existente de fechas. | Solo lectura |
| `prisma/schema.prisma` | Definición de `PeriodoPago`. | Solo lectura |
| `src/app/api/periodo_pago/route.ts` | Consulta de todos los periodos. | Solo lectura |
| `src/app/api/activar_periodo_pago/route.ts` | Mecanismo actual de activación. | Solo lectura |
| `src/controller/periodo_pago.ts` | Funciones cliente existentes. | Solo lectura |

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

- Todos los usuarios autenticados del grupo principal pueden cambiar el periodo
  activo.
- No existe periodo activo si el campo `abierto` de todos los periodos es
  falso.
- El cambio del periodo debe aplicarse globalmente para el resto de la
  aplicación.
- El componente conserva su ubicación actual en el footer del layout principal.

## Riesgos iniciales

| ID | Riesgo | Impacto | Tratamiento propuesto |
|---|---|---|---|
| `RISK-001` | Quedar con cero o varios periodos activos. | Alto | Desactivar todos los demás periodos y activar el seleccionado dentro de una transacción única. |
| `RISK-002` | Mostrar un periodo distinto al activo real. | Medio | Inicializar el selector con el periodo persistido como activo. |
| `RISK-003` | Mantener una selección visual que no se guardó. | Alto | Revertir la transacción, restaurar el periodo anterior y mostrar un error. |
| `RISK-004` | Permitir cambios sin autorización definida. | Medio | Aplicar el cambio a cualquier usuario autenticado, según decisión aprobada. |
| `RISK-005` | Mostrar fechas con formatos inconsistentes. | Bajo | Convertir fechas almacenadas a `DD/MM/YYYY` mediante una utilidad probada. |

## Preguntas abiertas

No hay preguntas abiertas para esta etapa.

## Aprobación

- Aprobado por: Usuario
- Fecha: 2026-10-14
- Observaciones: Se aprueba un orden ascendente; sin periodo activo se muestra
  una selección vacía; cualquier usuario autenticado puede activar periodos;
  todos los demás periodos deben desactivarse; si falla, se conserva el periodo
  anterior y se muestra un error.
