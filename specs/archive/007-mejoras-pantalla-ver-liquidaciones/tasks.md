# Tareas de implementación — 007-mejoras-pantalla-ver-liquidaciones

## Trazabilidad

| Requisito | Diseño | Criterio |
|-----------|--------|----------|
| `REQ-VL-001` | `DES-001` | `AC-001` |
| `REQ-VL-002` | `DES-002` | `AC-002` |
| `REQ-VL-003` | `DES-003` | `AC-003` |
| `REQ-VL-004` | `DES-004` | `AC-004` |
| `REQ-VL-005` | `DES-005` | `AC-005` |

## Tareas

**TASK-001 — Eliminar columnas PUESTO, SALARIO y DIAS LABORADOS de la tabla** — [x] Completada
- Eliminadas de `Table.Head`: "Puesto", "Salario", "Días Laborados".
- Eliminadas de `Table.Body`: celdas correspondientes a `fila.puesto`, `fila.salario`, `fila.dias_laborados`.
- Requisito: `REQ-VL-001`. Diseño: `DES-001`.
- Criterio de finalización: La tabla ya no muestra las columnas Puesto, Salario ni Días Laborados.
- Evidencia: Diff verificado; encabezados y celdas ausentes.

**TASK-002 — Agregar Tooltip con puesto y salario sobre el nombre del trabajador** — [x] Completada
- Importado `Tooltip` de flowbite-react.
- `fila.nombre_completo` envuelto en `<Tooltip trigger="hover" content={...}>` mostrando puesto y salario en líneas distintas (`<br />`).
- Salario según `unidad_pago`: 1 = "x Hora", otro = "Mensual".
- Requisito: `REQ-VL-002`. Diseño: `DES-002`.
- Criterio de finalización: Al pasar el mouse sobre el nombre se muestra Tooltip con puesto y salario en líneas distintas.
- Evidencia: Diff verificado; Tooltip implementado con `trigger="hover"` y `content`.

**TASK-003 — Reemplazar DIAS LABORADOS por ANTIGÜEDAD** — [x] Completada
- Agregada columna "Antigüedad" en `Table.Head`.
- En `Table.Body`, se extrae `antiguedad` del `payload` JSON de `Liquidacion` (cast a `{ antiguedad?: { years, months, days } }`) y se muestra `A: {years} M: {months} D: {days}`.
- Cuando `payload` no tiene `antiguedad`, se muestra "A: - M: - D: -".
- Requisito: `REQ-VL-003`. Diseño: `DES-003`.
- Criterio de finalización: La tabla muestra columna Antigüedad con formato `A: ___ M:___ D: ___`.
- Evidencia: Diff verificado; lógica de extracción y formateo implementada.

**TASK-004 — Igualar ancho de botones de acción** — [x] Completada
- Los botones "Ver", "Aprobar", "Borrar" usan `className="flex-1"` para tener el mismo ancho y ocupar el ancho de la columna.
- Requisito: `REQ-VL-004`. Diseño: `DES-004`.
- Criterio de finalización: Los tres botones de acción tienen el mismo ancho y ocupan el ancho de la columna.
- Evidencia: Diff verificado; `flex-1` aplicado a los tres botones.

**TASK-005 — Ajustar orden de columnas según especificación** — [x] Completada
- Orden final: Nº Empleado, Nombre, Fecha Ing, Fecha Salida, Antigüedad, Vacaciones, Modo Liquidación, Cesantía, Preaviso, Aguinaldo, Vacaciones, Total, Acciones.
- `colSpan` de la fila vacía ajustado de 15 a 13.
- Requisito: `REQ-VL-005`. Diseño: `DES-005`.
- Criterio de finalización: Las columnas aparecen en el orden especificado.
- Evidencia: Diff verificado; encabezados en orden correcto y colSpan ajustado.

**TASK-006 — Validación transversal** — [x] Completada
- `pnpm exec tsc --noEmit` → 0 errores.
- `git diff --check` → sin errores.
- `src/app/(home)/procesos/ver_liquidaciones/page.tsx` compila correctamente.
- Requisitos: todos. Diseño: todos.
- Criterio de finalización: Validaciones estáticas pasan y la pantalla funciona.

## Dependencias

- Todas las tareas son independientes entre sí (todas modifican el mismo archivo pero en secciones distintas).
- TASK-006 después de todas las anteriores.

## Preguntas abiertas

Ninguna adicional.
