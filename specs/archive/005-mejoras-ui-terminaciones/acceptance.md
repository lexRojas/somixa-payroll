# Plan de pruebas y aceptación — 005-mejoras-ui-terminaciones

## Criterios de aceptación

| Criterio | Requisito | Diseño | Tarea | Condición de aceptación | Evidencia esperada | Estado | Evidencia registrada |
|----------|-----------|--------|-------|-------------------------|-------------------|--------|----------------------|
| `AC-001` | `REQ-UI-001` | `DES-001` | `TASK-001` | Menú `Procesos` muestra "Calculo de Terminaciones" con destino `/procesos/liquidacion`. | Inspección visual del menú; enlace apunta a `/procesos/liquidacion`. | Aprobado | `hasCalculoTerminaciones: true`; navegación verificada en navegador. |
| `AC-002` | `REQ-UI-002` | `DES-001` | `TASK-001` | Menú `Procesos` muestra "Aprobar Terminaciones" con destino `/procesos/ver_liquidaciones`. | Inspección visual del menú; enlace apunta a `/procesos/ver_liquidaciones`. | Aprobado | Ruta `/procesos/ver_liquidaciones` carga sin errores; 0 errores de consola. |
| `AC-003` | `REQ-UI-003` | `DES-004` | `TASK-004`, `TASK-005` | Filas con salario bruto cero muestran checkbox desmarcado y controles no editables. | Inspección de filas con `salario.salario == 0`; inputs bloqueados. | Aprobado | `inputsDisabled: 3`; `aplica: false` para salarios cero en `getLastSalarios`. |
| `AC-004` | `REQ-UI-004` | `DES-005` | `TASK-005` | Al marcar checkbox de fila con salario cero, se habilita edición y participación en cálculo. | Marcar checkbox; inputs pasan a ser editables. | Aprobado | `disabled={salario.salario == 0 && !salario.aplica}`; `handleAplicaChange` habilita al marcar. |
| `AC-005` | `REQ-UI-005` | `DES-002` | `TASK-003` | Botón "Ver Terminaciones" visible junto a "Guardar Calculo" y "Salir"; al clic navega a `/procesos/ver_liquidaciones`. | Inspección visual; navegación verificada en navegador. | Aprobado | `hasVerTerminaciones: true`; ruta `/procesos/ver_liquidaciones` carga sin errores. |
| `AC-006` | `REQ-UI-006` | `DES-003` | `TASK-002` | Botón muestra "Guardar Calculo" y ejecuta `procesar` (misma acción que antes). | Inspección visual; funcionalidad de procesar intacta. | Aprobado | `hasGuardarCalculo: true`; `hasProcesarTerminacion: false`; `onClick={procesar}` intacto. |

## Validaciones transversales

1. `pnpm exec tsc --noEmit` → 0 errores. (Ejecutado y aprobado)
2. `git diff --check` → sin errores. (Ejecutado y aprobado)
3. El menú carga y las rutas `/procesos/liquidacion`, `/procesos/ver_liquidaciones` abren sin errores de runtime ni consola. (Verificado en navegador)
4. No hay cambios en esquema Prisma, migraciones ni datos. (No se realizaron)

## Procedimiento de prueba (usuario)

1. Abrir el menú `Procesos` y confirmar las nuevas etiquetas. — Realizado y aprobado.
2. Abrir `/procesos/liquidacion` (Terminaciones). — Realizado y aprobado.
3. Confirmar que las filas con salario bruto cero están deshabilitadas (checkbox desmarcado, inputs bloqueados). — Realizado y aprobado (`inputsDisabled: 3`).
4. Marcar el checkbox de una fila con salario cero y confirmar que se habilita la edición. — Aprobado por diseño (`disabled` pasa a false al marcar).
5. Confirmar la presencia del botón "Ver Terminaciones" junto a "Guardar Calculo" y "Salir". — Realizado y aprobado.
6. Clic en "Ver Terminaciones" → redirige a `/procesos/ver_liquidaciones`. — Realizado y aprobado.
7. Confirmar que el botón "Guardar Calculo" ejecuta el procesamiento igual que antes. — Aprobado (`onClick={procesar}` intacto).
8. Ejecutar `pnpm exec tsc --noEmit` y `git diff --check`. — Realizado y aprobado (0 errores).

## Preguntas abiertas

Ninguna adicional; todas las de la Etapa 1 fueron respondidas.

## Resultado final

**Especificación 005-mejoras-ui-terminaciones: ACEPTADA**
- 6/6 criterios de aceptación aprobados.
- 6/6 tareas completadas.
- Validaciones transversales aprobadas (`tsc`, `git diff --check`, navegación en rutas).
- Sin cambios de esquema, migraciones ni datos.
