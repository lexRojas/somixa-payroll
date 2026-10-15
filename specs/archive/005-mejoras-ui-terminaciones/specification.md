# Especificación — 005-mejoras-ui-terminaciones

## Problema
El menú de Procesos y la pantalla de Terminaciones requieren ajustes menores de UI y reglas de presentación: renombrar dos opciones de menú, deshabilitar filas con salario bruto cero, agregar un botón de navegación y renombrar un botón de acción sin cambiar su comportamiento.

## Objetivo
Ajustar menores de UI en el módulo de Procesos conforme a los requisitos aprobados.

## Requisitos EARS

| ID | Patrón EARS | Requisito | Criterios relacionados |
|----|-------------|-----------|------------------------|
| `REQ-UI-001` | Ubicuo | El sistema deberá mostrar en el menú `Procesos` la opción **"Calculo de Terminaciones"** en lugar de "Terminaciones", manteniendo el destino `/procesos/liquidacion`. | `AC-001` |
| `REQ-UI-002` | Ubicuo | El sistema deberá mostrar en el menú `Procesos` la opción **"Aprobar Terminaciones"** en lugar de "Ver Liquidaciones", manteniendo el destino `/procesos/ver_liquidaciones`. | `AC-002` |
| `REQ-UI-003` | Dirigido por estado | Mientras una fila de la pantalla de Terminaciones tenga salario bruto igual a cero, el sistema deberá mostrar su checkbox desmarcado e impedir cualquier edición o interacción con esa fila. | `AC-003` |
| `REQ-UI-004` | Dirigido por evento | Cuando un usuario marque el checkbox de una fila con salario bruto cero en la pantalla de Terminaciones, el sistema deberá permitir editar los valores y que la fila participe en el cálculo. | `AC-004` |
| `REQ-UI-005` | Ubicuo | El sistema deberá mostrar en la pantalla de Terminaciones un botón **"Ver Terminaciones"** junto a los botones "Guardar Calculo" y "Salir", que al hacer clic navegue a `/procesos/ver_liquidaciones`. | `AC-005` |
| `REQ-UI-006` | Ubicuo | El sistema deberá mostrar en la pantalla de Terminaciones el botón con la etiqueta **"Guardar Calculo"** en lugar de "Procesar Terminación", manteniendo la misma acción de procesamiento (`procesar`). | `AC-006` |

## Reglas de negocio
1. El salario bruto cero se determina por el campo `salario.salario == 0` en la pantalla de Terminaciones.
2. Una fila deshabilitada por salario cero tiene su checkbox desmarcado; sus campos de texto y controles no son editables ni interactuables.
3. Marcar el checkbox de una fila con salario cero habilita la edición y la participación en el cálculo.
4. El botón "Guardar Calculo" ejecuta exactamente la misma función `procesar` que ejecutaba "Procesar Terminación".

## Alcance incluido
- `src/components/menu.tsx`: textos de menú.
- `src/app/(home)/procesos/liquidacion/page.tsx`: botones y lógica de filas.
- `src/components/FilaSalario.tsx`: deshabilitado de fila por salario cero (si corresponde).

## Alcance excluido
- Migraciones SQL, cambios de esquema Prisma o datos reales.
- Renombrado de entidades de base de datos, campos de Prisma o rutas de API.
- Cambios de autenticación, autorización ni permisos.
- Cualquier cambio fuera de la UI descrita.

## Privacidad y seguridad
- No se manejan secretos ni datos personales reales en la especificación.
- No hay cambios de autenticación ni autorización.

## Trazabilidad (pendiente de completar en diseño y tareas)
- `REQ-UI-001` → `DES-*` → `TASK-*` → `AC-001`
- `REQ-UI-002` → `DES-*` → `TASK-*` → `AC-002`
- `REQ-UI-003` → `DES-*` → `TASK-*` → `AC-003`
- `REQ-UI-004` → `DES-*` → `TASK-*` → `AC-004`
- `REQ-UI-005` → `DES-*` → `TASK-*` → `AC-005`
- `REQ-UI-006` → `DES-*` → `TASK-*` → `AC-006`
