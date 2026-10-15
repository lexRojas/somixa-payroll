# Especificación — 007-mejoras-pantalla-ver-liquidaciones

## Problema
La pantalla de ver liquidaciones muestra columnas que el usuario considera innecesarias (Puesto, Salario, Días Laborados) y no muestra la antigüedad calculada previamente. Además, los botones de acción no tienen un ancho consistente.

## Objetivo
Mejorar la presentación de la tabla en `/procesos/ver_liquidaciones` eliminando columnas, agregando Tooltip con puesto y salario sobre el nombre, reemplazando días laborados por antigüedad, y igualando el ancho de los botones de acción.

## Requisitos EARS

| ID | Patrón EARS | Requisito | Criterios relacionados |
|----|-------------|-----------|------------------------|
| `REQ-VL-001` | Ubicuo | El sistema deberá eliminar de la tabla de la pantalla `/procesos/ver_liquidaciones` las columnas "Puesto", "Salario" y "Días Laborados". | `AC-001` |
| `REQ-VL-002` | Ubicuo | El sistema deberá mostrar en un Tooltip, al pasar el mouse sobre el nombre del trabajador, el puesto y el salario (por mes o por hora según `unidad_pago`), en líneas distintas. | `AC-002` |
| `REQ-VL-003` | Ubicuo | El sistema deberá reemplazar la columna "Días Laborados" por una columna "Antigüedad" que muestre el formato `A: ___ M:___ D: ___` (años, meses, días), extrayendo los datos del campo `payload` de la liquidación. | `AC-003` |
| `REQ-VL-004` | Ubicuo | El sistema deberá mostrar los botones de acciones de la última columna ("Ver", "Aprobar", "Borrar") con el mismo ancho, ocupando el ancho disponible de la columna. | `AC-004` |
| `REQ-VL-005` | Ubicuo | El sistema deberá mostrar las columnas de la tabla en el siguiente orden: Nº Empleado, Nombre, Fecha Ing, Fecha Salida, Antigüedad, Vacaciones, Modo Liquidación, Cesantía, Preaviso, Aguinaldo, Vacaciones, Total, Acciones. | `AC-005` |

## Reglas de negocio
1. El Tooltip muestra puesto y salario en líneas distintas al pasar el mouse sobre el nombre del trabajador.
2. El salario se muestra según `unidad_pago`: 1 = "x Hora", otro = "Mensual".
3. La antigüedad se extrae del campo `payload` JSON de `Liquidacion` (estructura `antiguedad: { years, months, days }`).
4. El formato de antigüedad es `A: {years} M: {months} D: {days}`.
5. Los botones de acción ("Ver", "Aprobar", "Borrar") tienen el mismo ancho y ocupan el ancho de la columna.
6. "Aprobar" y "Borrar" solo se muestran cuando `estado === "pendiente"`.

## Alcance incluido
- `src/app/(home)/procesos/ver_liquidaciones/page.tsx`: tabla, Tooltip, columna Antigüedad, botones de acción.

## Alcance excluido
- Migraciones SQL, cambios de esquema Prisma, datos reales.
- Cambios en el modelo `Liquidacion` de Prisma.
- Cambios en otras pantallas o rutas API.
- Autenticación, autorización.

## Privacidad y seguridad
- No se manejan secretos ni datos personales reales en la especificación.
- No hay cambios de autenticación ni autorización.

## Trazabilidad (pendiente de completar en diseño y tareas)
- `REQ-VL-001` → `DES-*` → `TASK-*` → `AC-001`
- `REQ-VL-002` → `DES-*` → `TASK-*` → `AC-002`
- `REQ-VL-003` → `DES-*` → `TASK-*` → `AC-003`
- `REQ-VL-004` → `DES-*` → `TASK-*` → `AC-004`
- `REQ-VL-005` → `DES-*` → `TASK-*` → `AC-005`
