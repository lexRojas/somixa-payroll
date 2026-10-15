# Diseño técnico — 005-mejoras-ui-terminaciones

## Archivos afectados

| Archivo | Cambio |
|---------|--------|
| `src/components/menu.tsx` | Línea 67: `"Terminaciones"` → `"Calculo de Terminaciones"`; línea 68: `"Ver Liquidaciones"` → `"Aprobar Terminaciones"` |
| `src/app/(home)/procesos/liquidacion/page.tsx` | Línea 499: `"Procesar Terminación"` → `"Guardar Calculo"`; agregar `<Button>Ver Terminaciones</Button>` con navegación a `/procesos/ver_liquidaciones` entre "Guardar Calculo" y "Salir"; pasar prop `disabled` a `FilaSalario` cuando `salario.salario == 0` |
| `src/components/FilaSalario.tsx` | Agregar prop `disabled`; cuando `disabled` esté activo, checkbox desmarcado y controles de edición inactivos |

## Decisiones de diseño

- **DES-001**: El menú solo cambia el texto visible; los `href` no se modifican (`/procesos/liquidacion` y `/procesos/ver_liquidaciones` se mantienen). Satisface `REQ-UI-001`, `REQ-UI-002`.
- **DES-002**: El botón "Ver Terminaciones" usa `navegate.push("/procesos/ver_liquidaciones")` (patrón ya usado en la pantalla para "Salir"). Satisface `REQ-UI-005`.
- **DES-003**: El botón "Guardar Calculo" conserva `onClick={procesar}` sin cambios de lógica. Satisface `REQ-UI-006`.
- **DES-004**: La fila con salario bruto cero se deshabilita pasando `disabled` a `FilaSalario`; el checkbox permanece desmarcado y los inputs se vuelven de solo lectura / deshabilitados. Satisface `REQ-UI-003`.
- **DES-005**: Al marcar el checkbox de una fila con salario cero, `handleAplicaChange` habilita la edición (lógica existente en `page.tsx`). Satisface `REQ-UI-004`.

## Riesgos

- Ninguno de los cambios toca esquema de datos, migraciones ni autenticación.
- El componente `FilaSalario` es compartido; el cambio de prop `disabled` es opcional y retrocompatible.

## Preguntas abiertas

Ninguna adicional; todas respondidas en la Etapa 1.

## Trazabilidad

| Requisito | Diseño | Criterio |
|-----------|--------|----------|
| `REQ-UI-001` | `DES-001` | `AC-001` |
| `REQ-UI-002` | `DES-001` | `AC-002` |
| `REQ-UI-003` | `DES-004` | `AC-003` |
| `REQ-UI-004` | `DES-005` | `AC-004` |
| `REQ-UI-005` | `DES-002` | `AC-005` |
| `REQ-UI-006` | `DES-003` | `AC-006` |
