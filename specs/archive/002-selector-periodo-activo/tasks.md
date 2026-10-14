# Tareas: 002 Selector global de periodo activo

## Metadatos

- Estado: Completadas
- Tipo: Funcional y transversal
- Responsable: Usuario
- Fecha: 2026-10-14
- Diseño relacionado: `design.md`

## Tareas

### TAREA-001 — Server Action transaccional

- **Archivo:** `src/app/lib/actions/periodoPago.ts` (nuevo)
- **Acción:** crear `activarPeriodo(idperiodopago: string)` con `"use server"`, validación de sesión, verificación de existencia del periodo y `prisma.$transaction` que desactiva todos los demás y activa el seleccionado.
- **Requisitos:** `REQ-PERIODO-005`, `REQ-PERIODO-006`
- **Riesgos:** `RISK-001`, `RISK-003`, `RISK-006`
- **Estado:** Completada — creada con validación JWT (`jose`) y `prisma.$transaction` (updateMany + update).

### TAREA-002 — Componente cliente del selector

- **Archivo:** `src/components/SelectorPeriodo.tsx` (nuevo)
- **Acción:** crear `<select>` con placeholder `Seleccione un periodo`, formato `ID - DD/MM/YYYY al DD/MM/YYYY`, estado inicial con el periodo activo, bloqueo durante el proceso, restauración en error, mensaje `No fue posible cambiar el periodo activo` y `router.refresh()` en éxito.
- **Requisitos:** `REQ-PERIODO-002`, `REQ-PERIODO-003`, `REQ-PERIODO-004`, `REQ-PERIODO-006`, `REQ-PERIODO-007`, `REQ-PERIODO-008`
- **Riesgos:** `RISK-002`, `RISK-003`, `RISK-005`
- **Estado:** Completada — creado con placeholder, bloqueo, restauración, mensaje de error y `router.refresh()`.

### TAREA-003 — Adaptar `InfoPeriodo.tsx`

- **Archivo:** `src/components/InfoPeriodo.tsx` (modificar)
- **Acción:** consultar todos los periodos ordenados ascendentemente, determinar el activo y renderizar `SelectorPeriodo` conservando la ubicación en el footer.
- **Requisitos:** `REQ-PERIODO-001`, `REQ-PERIODO-003`
- **Riesgos:** `RISK-002`, `RISK-005`
- **Estado:** Completada — consulta con `orderBy fechainicio asc` y render de `SelectorPeriodo` en el footer.

### TAREA-004 — Utilidad de formato de fecha

- **Archivo:** `src/scripts/tools.ts` (modificar solo si es necesario)
- **Acción:** reutilizar `getFormateDate` o añadir una variante con separador `/` para el formato `DD/MM/YYYY`, sin cambiar el comportamiento existente de funciones ya usadas.
- **Requisitos:** `REQ-PERIODO-002`
- **Riesgos:** `RISK-005`
- **Estado:** Completada sin cambios — se reutilizó `getFormateDate` adaptando el separador en `SelectorPeriodo.tsx`; `tools.ts` quedó intacto.

### TAREA-005 — Validación de tipos y build

- **Archivo:** ninguno (validación)
- **Acción:** ejecutar `pnpm exec tsc --noEmit` y `pnpm lint`; registrar el error preexistente de `doc/page-template.tsx` como conocido y fuera de alcance.
- **Requisitos:** Todos
- **Riesgos:** Ninguno
- **Estado:** Completada con limitación — `tsc --noEmit` sin errores nuevos (solo el preexistente de `doc/page-template.tsx`); ESLint sobre los 3 archivos sin errores; `pnpm lint` no ejecutable porque Next 16 eliminó `next lint`.

### TAREA-006 — Verificación funcional en navegador

- **Archivo:** ninguno (validación)
- **Acción:** con el proyecto en ejecución, verificar carga de opciones, preselección, cambio exitoso, persistencia tras refresco y mensaje de error (este último si es reproducible sin alterar datos).
- **Requisitos:** `REQ-PERIODO-001` a `REQ-PERIODO-008`
- **Riesgos:** `RISK-001`, `RISK-003`
- **Estado:** Completada — verificación funcional en `http://localhost:3000/` con sesión autenticada; ver `acceptance.md` para la evidencia.

## Orden de ejecución

```text
TAREA-001 → TAREA-004 → TAREA-002 → TAREA-003 → TAREA-005 → TAREA-006
```

## Trazabilidad

| Tarea | Requisitos | Criterios |
|---|---|---|
| `TAREA-001` | `REQ-PERIODO-005`, `REQ-PERIODO-006` | `AC-005`, `AC-006` |
| `TAREA-002` | `REQ-PERIODO-002`, `REQ-PERIODO-003`, `REQ-PERIODO-004`, `REQ-PERIODO-006`, `REQ-PERIODO-007`, `REQ-PERIODO-008` | `AC-002`, `AC-003`, `AC-004`, `AC-006`, `AC-007` |
| `TAREA-003` | `REQ-PERIODO-001`, `REQ-PERIODO-003` | `AC-001`, `AC-003` |
| `TAREA-004` | `REQ-PERIODO-002` | `AC-002` |
| `TAREA-005` | Todos | `AC-008` |
| `TAREA-006` | Todos | `AC-001` a `AC-008` |

## Notas

- La `TAREA-006` cambiará el periodo activo de la base de datos de desarrollo al probar; es una operación reversible (se puede reactivar el periodo original) y se ejecutará solo durante la etapa de pruebas aprobada.
- No se modifican migraciones, esquema ni la pantalla `Fijar periodo planillas`.

## Preguntas abiertas

No hay preguntas abiertas para esta etapa.

## Aprobación

- Aprobado por: Usuario
- Fecha: 2026-10-14
- Observaciones: Etapa de tareas aprobada sin preguntas abiertas.
