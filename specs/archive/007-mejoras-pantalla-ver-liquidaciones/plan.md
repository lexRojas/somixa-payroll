# Plan — 007-mejoras-pantalla-ver-liquidaciones

## Identificador y nombre
- Especificación: `007-mejoras-pantalla-ver-liquidaciones`
- Carpeta: `specs/active/007-mejoras-pantalla-ver-liquidaciones/`

## Tipo de cambio
Funcional (UI y presentación de datos en pantalla de ver liquidaciones).

## Objetivo
Mejorar la pantalla `/procesos/ver_liquidaciones`:
1. Eliminar columnas PUESTO, SALARIO y DIAS LABORADOS de la tabla.
2. Mostrar PUESTO y SALARIO (por mes o por hora) en un Tooltip al pasar el mouse sobre el nombre del trabajador (en líneas distintas).
3. Reemplazar DIAS LABORADOS por ANTIGÜEDAD con formato `A: ___ M:___ D: ___` (años, meses, días).
4. Los botones de acciones de la última columna deben tener el mismo ancho y ocupar el ancho de la columna.

## Respuestas a preguntas abiertas (etapa 1)
P1. La antigüedad ya se calculó en Cálculos Terminación y se guarda en el campo `payload` de `Liquidacion` (estructura `antiguedad: { years, months, days }`).
P2. Usar `Tooltip` de flowbite-react (ya disponible como dependencia).
P3. Sí, puesto y salario en un mismo Tooltip, en líneas distintas.
P4. Botones iguales y ocupando el ancho de la columna.
P5. Orden columnas: Nº Empleado, Nombre, Fecha Ing, Fecha Salida, Antiguedad, Vacaciones, Modo Liquidacion, Cesantia, Preaviso, Aguinaldo, Vacaciones, Total, Acciones.
P6. Ya indicado en P5.
P7. Solo puesto y salario en el Tooltip.

## Archivo afectado
- `src/app/(home)/procesos/ver_liquidaciones/page.tsx`

## Alcance incluido
- Modificación de la tabla en `ver_liquidaciones/page.tsx`.
- Extracción de antigüedad desde el campo `payload` JSON de `Liquidacion`.

## Alcance excluido
- Migraciones SQL, cambios de esquema Prisma, datos reales.
- Cambios en el modelo `Liquidacion` de Prisma.
- Cambios en otras pantallas o rutas API.
- Autenticación, autorización.

## Etapas previstas
1. Plan inicial → `plan.md` (aprobado)
2. Requisitos EARS → `specification.md`
3. Diseño técnico → `design.md`
4. Tareas de implementación → `tasks.md`
5. Plan de pruebas y aceptación → `acceptance.md`
6. Revisión de preparación
7. Implementación y pruebas (solo con aprobación explícita posterior)
8. Archivado (solo tras aceptación explícita)

## Riesgos y supuestos
- No hay migraciones ni cambios de datos.
- flowbite-react tiene componente `Tooltip` disponible.
- La antigüedad se extrae del `payload` de `Liquidacion`.

## Preguntas abiertas
Ninguna adicional; P1–P7 respondidas por el usuario.
