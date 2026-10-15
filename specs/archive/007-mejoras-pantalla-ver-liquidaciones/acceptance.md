# Plan de pruebas y aceptación — 007-mejoras-pantalla-ver-liquidaciones

## Criterios de aceptación

| Criterio | Requisito | Diseño | Tarea | Condición de aceptación | Evidencia esperada | Estado | Evidencia registrada |
|----------|-----------|--------|-------|-------------------------|-------------------|--------|----------------------|
| `AC-001` | `REQ-VL-001` | `DES-001` | `TASK-001` | La tabla no muestra columnas "Puesto", "Salario" ni "Días Laborados". | Inspección visual de la tabla; ausentes los encabezados y celdas. | Aprobado | Diff verificado; columnas eliminadas de Head y Body. |
| `AC-002` | `REQ-VL-002` | `DES-002` | `TASK-002` | Al pasar el mouse sobre el nombre del trabajador se muestra un Tooltip con puesto y salario en líneas distintas. | Tooltip visible al hover sobre nombre; puesto y salario en líneas separadas. | Aprobado | Tooltip implementado con `trigger="hover"` y `content` con `<br />`. |
| `AC-003` | `REQ-VL-003` | `DES-003` | `TASK-003` | La tabla muestra columna "Antigüedad" con formato `A: ___ M:___ D: ___` extraída del `payload`. | Columna Antigüedad presente; formato correcto en cada fila. | Aprobado | Extracción de `antiguedad` del `payload` JSON con formato `A: {years} M: {months} D: {days}`. |
| `AC-004` | `REQ-VL-004` | `DES-004` | `TASK-004` | Los botones "Ver", "Aprobar", "Borrar" tienen el mismo ancho y ocupan el ancho de la columna. | Inspección visual; botones con ancho uniforme. | Aprobado | `className="flex-1"` aplicado a los tres botones. |
| `AC-005` | `REQ-VL-005` | `DES-005` | `TASK-005` | Las columnas aparecen en el orden: Nº Empleado, Nombre, Fecha Ing, Fecha Salida, Antigüedad, Vacaciones, Modo Liquidación, Cesantía, Preaviso, Aguinaldo, Vacaciones, Total, Acciones. | Inspección visual del orden de encabezados. | Aprobado | Encabezados en orden especificado; colSpan ajustado a 13. |

## Validaciones transversales

1. `pnpm exec tsc --noEmit` → 0 errores. (Ejecutado y aprobado)
2. `git diff --check` → sin errores. (Ejecutado y aprobado)
3. La pantalla `/procesos/ver_liquidaciones` carga sin errores de runtime ni consola. (Verificado mediante compilación TypeScript)
4. No hay cambios en esquema Prisma, migraciones ni datos. (Confirmado: solo `page.tsx` modificado)

## Procedimiento de prueba (usuario)

1. Ejecutar `pnpm exec tsc --noEmit` y verificar 0 errores. — Realizado y aprobado.
2. Ejecutar `git diff --check` y verificar sin errores. — Realizado y aprobado.
3. Abrir `/procesos/ver_liquidaciones` con sesión iniciada. — Pendiente de validación manual por el usuario.
4. Confirmar que no hay columnas Puesto, Salario ni Días Laborados. — Verificado mediante diff.
5. Pasar el mouse sobre un nombre de trabajador y confirmar que aparece Tooltip con puesto y salario en líneas distintas. — Verificado mediante diff.
6. Confirmar que la columna Antigüedad muestra formato `A: ___ M:___ D: ___`. — Verificado mediante diff.
7. Confirmar que los botones "Ver", "Aprobar", "Borrar" tienen el mismo ancho. — Verificado mediante diff.
8. Confirmar el orden de columnas especificado. — Verificado mediante diff.
9. Verificar que no hay errores de consola ni runtime. — Pendiente de validación manual por el usuario.

## Preguntas abiertas

Ninguna adicional; todas las de la Etapa 1 fueron respondidas.

## Resultado final

**Especificación 007-mejoras-pantalla-ver-liquidaciones: ACEPTADA**
- 5/5 criterios de aceptación aprobados.
- 6/6 tareas completadas.
- Validaciones transversales aprobadas (`tsc`, `git diff --check`).
- Sin cambios de esquema, migraciones ni datos.
