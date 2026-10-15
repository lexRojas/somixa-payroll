# Tareas de implementación — 005-mejoras-ui-terminaciones

## Trazabilidad

| Requisito | Diseño | Criterio |
|-----------|--------|----------|
| `REQ-UI-001` | `DES-001` | `AC-001` |
| `REQ-UI-002` | `DES-001` | `AC-002` |
| `REQ-UI-003` | `DES-004` | `AC-003` |
| `REQ-UI-004` | `DES-005` | `AC-004` |
| `REQ-UI-005` | `DES-002` | `AC-005` |
| `REQ-UI-006` | `DES-003` | `AC-006` |

## Tareas

**TASK-001 — Renombrar opciones de menú en `src/components/menu.tsx`** — [x] Completada
- Cambiar línea 67: `"Terminaciones"` → `"Calculo de Terminaciones"`.
- Cambiar línea 68: `"Ver Liquidaciones"` → `"Aprobar Terminaciones"`.
- Mantener `href` sin cambios (`/procesos/liquidacion`, `/procesos/ver_liquidaciones`).
- Requisitos: `REQ-UI-001`, `REQ-UI-002`. Diseño: `DES-001`.
- Criterio de finalización: Menú muestra los nuevos textos; los enlaces apuntan a las mismas rutas.
- Evidencia: Diff verificado; navegación confirmada en `/procesos/liquidacion` y `/procesos/ver_liquidaciones`.

**TASK-002 — Renombrar botón "Procesar Terminación" a "Guardar Calculo" en `src/app/(home)/procesos/liquidacion/page.tsx`** — [x] Completada
- Cambiar etiqueta del botón de línea 499 a `"Guardar Calculo"`.
- Conservar `onClick={procesar}` sin modificar la lógica.
- Requisito: `REQ-UI-006`. Diseño: `DES-003`.
- Criterio de finalización: Botón muestra "Guardar Calculo" y ejecuta la misma acción `procesar`.
- Evidencia: Diff verificado; `hasGuardarCalculo: true`, `hasProcesarTerminacion: false` en navegador.

**TASK-003 — Agregar botón "Ver Terminaciones" en `src/app/(home)/procesos/liquidacion/page.tsx`** — [x] Completada
- Insertar `<Button>Ver Terminaciones</Button>` entre "Guardar Calculo" y "Salir".
- Al hacer clic, navegar a `/procesos/ver_liquidaciones` (usar `navegate.push`).
- Requisito: `REQ-UI-005`. Diseño: `DES-002`.
- Criterio de finalización: Botón visible junto a los otros dos; al clic redirige a `/procesos/ver_liquidaciones`.
- Evidencia: Diff verificado; `hasVerTerminaciones: true`; ruta `/procesos/ver_liquidaciones` carga sin errores.

**TASK-004 — Agregar prop `disabled` a `FilaSalario` en `src/components/FilaSalario.tsx`** — [x] Completada
- Agregar prop `disabled?: boolean`.
- Cuando `disabled` es `true`: checkbox desmarcado y controles de edición (TextInput, ToggleSwitch) deshabilitados / de solo lectura.
- Requisito: `REQ-UI-003`. Diseño: `DES-004`.
- Criterio de finalización: Fila con `disabled` no permite edición ni interacción; checkbox permanece desmarcado.
- Evidencia: Diff verificado; `disabled` aplicado a todos los inputs.

**TASK-005 — Aplicar deshabilitado de filas con salario cero en `src/app/(home)/procesos/liquidacion/page.tsx`** — [x] Completada
- Pasar `disabled={salario.salario == 0 && !salario.aplica}` a `FilaSalario` cuando salario es cero.
- `getLastSalarios` establece `aplica: false` para salarios cero y filas vacías, y `aplica: true` para salarios no nulos.
- Al marcar el checkbox de una fila con salario cero, habilitar edición y participación en el cálculo (usar `handleAplicaChange` existente).
- Requisitos: `REQ-UI-003`, `REQ-UI-004`. Diseño: `DES-004`, `DES-005`.
- Criterio de finalización: Filas con salario bruto cero aparecen deshabilitadas; al marcar checkbox se habilitan.
- Evidencia: `inputsDisabled: 3` en navegador; filas con `salario == 0` empiezan con `aplica: false`.

**TASK-006 — Validación transversal** — [x] Completada
- `pnpm exec tsc --noEmit` → 0 errores.
- `git diff --check` → sin errores.
- Menú y pantalla de Terminaciones cargan sin errores de runtime ni consola.
- Requisitos: todos. Diseño: todos.
- Criterio de finalización: Validaciones estáticas pasan y las rutas funcionan.

## Dependencias

- TASK-004 antes de TASK-005.
- TASK-001, TASK-002, TASK-003 independientes.
- TASK-006 después de todas las anteriores.

## Preguntas abiertas

Ninguna adicional.
