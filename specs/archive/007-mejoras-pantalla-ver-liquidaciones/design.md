# Diseño técnico — 007-mejoras-pantalla-ver-liquidaciones

## Archivo afectado

| Archivo | Cambio |
|---------|--------|
| `src/app/(home)/procesos/ver_liquidaciones/page.tsx` | Reordenar columnas, eliminar PUESTO/SALARIO/DIAS LABORADOS, agregar Tooltip sobre nombre, reemplazar por ANTIGÜEDAD, igualar ancho de botones |

## Decisiones de diseño

- **DES-001**: Eliminar las columnas "Puesto", "Salario" y "Días Laborados" tanto de `Table.Head` como de `Table.Body`. Satisface `REQ-VL-001`.
- **DES-002**: Envolver el nombre del trabajador (`fila.nombre_completo`) en un `Tooltip` de flowbite-react que muestre puesto y salario en líneas distintas. El salario se muestra según `unidad_pago` (1 = "x Hora", otro = "Mensual"). Satisface `REQ-VL-002`.
- **DES-003**: Agregar columna "Antigüedad" que extrae `antiguedad: { years, months, days }` del campo `payload` JSON de `Liquidacion` y muestra `A: {years} M: {months} D: {days}`. Satisface `REQ-VL-003`.
- **DES-004**: Los botones de acción ("Ver", "Aprobar", "Borrar") usan clases para tener el mismo ancho y ocupar el ancho de la columna. Satisface `REQ-VL-004`.
- **DES-005**: Orden final de columnas: Nº Empleado, Nombre, Fecha Ing, Fecha Salida, Antigüedad, Vacaciones, Modo Liquidación, Cesantía, Preaviso, Aguinaldo, Vacaciones, Total, Acciones. Satisface `REQ-VL-005`.

## Riesgos

- El campo `payload` es de tipo JSON en Prisma; se necesitará hacer un cast para acceder a `antiguedad`. Si alguna fila no tiene el campo `antiguedad` en el payload, se mostrará vacío o un valor por defecto.
- flowbite-react `Tooltip` debe importarse correctamente.

## Preguntas abiertas

Ninguna adicional; P1–P7 respondidas en la Etapa 1.

## Trazabilidad

| Requisito | Diseño | Criterio |
|-----------|--------|----------|
| `REQ-VL-001` | `DES-001` | `AC-001` |
| `REQ-VL-002` | `DES-002` | `AC-002` |
| `REQ-VL-003` | `DES-003` | `AC-003` |
| `REQ-VL-004` | `DES-004` | `AC-004` |
| `REQ-VL-005` | `DES-005` | `AC-005` |
