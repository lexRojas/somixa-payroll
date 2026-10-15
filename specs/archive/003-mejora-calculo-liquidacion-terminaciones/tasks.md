# Tareas: 003 Mejora cálculo y gestión de liquidaciones

## Reglas

- Cada tarea debe ser pequeña, verificable y tener un resultado observable.
- Toda tarea funcional debe relacionarse con al menos un requisito.
- El trabajo técnico sin requisito funcional debe incluir una justificación.
- Una tarea se ejecuta únicamente después de recibir aprobación.
- Las migraciones (TASK-015, TASK-016) requieren aprobación independiente.

## Tareas

- [x] **TASK-001 — Helper de días laborados**
  - Requisitos: `REQ-LIQ-001`, `REQ-LIQ-002`
  - Diseño: `DES-003`
  - Objetivo: crear `calcularDiasLaborados(fecha_ingreso, fecha_salida,
    unidad_pago, domingosLaborados)` en `src/scripts/tools.ts` con las dos
    reglas (unidad 2: todos los días calendario; unidad 1: excluir domingos
    sin horas registradas).
  - Archivos previstos: `src/scripts/tools.ts`
  - Dependencias: Ninguna
  - Riesgos: cálculo de día de semana con fechas `YYYY-MM-DD` (evitar zona
    horaria).
  - Validación: casos de prueba (14 días con 2 domingos: unidad 2 → 14,
    unidad 1 → 12) + `pnpm exec tsc --noEmit`.
  - Criterios de finalización: función con las dos reglas y casos
    verificados.
  - Requiere aprobación: Sí

- [x] **TASK-002 — Contrato de resultado e integración de días en
  `serverAction_getLiquidacion`**
  - Requisitos: `REQ-LIQ-001`, `REQ-LIQ-002`, `REQ-LIQ-003`,
    `REQ-LIQ-005`, `REQ-LIQ-006`
  - Diseño: `DES-003`, `DES-004`
  - Objetivo: retorno `{ok:true,data} | {ok:false,error}`; añadir
    `unidad_pago` al input; obtener domingos con registro en
    `RegistoPagos`; validar `Σ last_day_work > 0`; mantener intacta la
    fórmula del promedio (denominador = grilla).
  - Archivos previstos: `src/controller/serverAction.ts`
  - Dependencias: `TASK-001`
  - Riesgos: romper el consumidor único (pantalla de Terminaciones).
  - Validación: `tsc` + revisión de la fórmula del denominador (grep).
  - Criterios de finalización: contrato nuevo, días calculados, promedio
    sin cambios.
  - Requiere aprobación: Sí

- [x] **TASK-003 — Validaciones y manejo de error en la pantalla de
  Terminaciones**
  - Requisitos: `REQ-LIQ-004`, `REQ-LIQ-006`
  - Diseño: `DES-004`
  - Objetivo: validar antes de procesar (empleado seleccionado,
    `fecha_salida` vacía o `< fecha_ingreso`; futura permitida) y abortar
    con toast si `ok:false`, sin PDF ni mensaje de éxito.
  - Archivos previstos: `src/app/(home)/procesos/liquidacion/page.tsx`
  - Dependencias: `TASK-002`
  - Riesgos: Ninguno adicional.
  - Validación: manual en navegador con cada caso (`EDGE-004`,
    `EDGE-005`, `EDGE-009`).
  - Criterios de finalización: los casos muestran error y no descargan.
  - Requiere aprobación: Sí

- [x] **TASK-004 — Modelo `Liquidacion` en el esquema**
  - Requisitos: `REQ-LIQ-007`
  - Diseño: `DES-001`
  - Objetivo: añadir el modelo con `@unique` por empleado y la relación en
    `Empleado` (solo esquema; la migración es `TASK-015`).
  - Archivos previstos: `prisma/schema.prisma`
  - Dependencias: Ninguna
  - Riesgos: `prisma generate` afectado por el bloqueo Typed SQL
    preexistente.
  - Validación: `pnpm exec prisma validate` + `tsc` (si la generación
    falla, se reporta como riesgo).
  - Criterios de finalización: esquema válido con el modelo nuevo.
  - Requiere aprobación: Sí

- [x] **TASK-005 — Server actions de liquidaciones**
  - Requisitos: `REQ-LIQ-007`, `REQ-LIQ-011`, `REQ-LIQ-013`
  - Diseño: `DES-002`
  - Objetivo: crear `src/app/lib/actions/liquidacion.ts` con
    `registrarLiquidacion`, `listarLiquidaciones`, `aprobarLiquidacion`
    (transacción + `updateMany` condicionado) y `eliminarLiquidacion` (solo
    pendiente), todos con `verificarSesion()`.
  - Archivos previstos: `src/app/lib/actions/liquidacion.ts`
  - Dependencias: `TASK-004`
  - Riesgos: `RISK-002` (atomicidad de la aprobación).
  - Validación: `tsc` + revisión estática de la transacción y del `count`.
  - Criterios de finalización: 4 acciones con contrato y sesión verificada.
  - Requiere aprobación: Sí

- [x] **TASK-006 — Helper de PDF compartido**
  - Requisitos: `REQ-LIQ-016`, `REQ-LIQ-017`
  - Diseño: `DES-006`
  - Objetivo: crear `src/scripts/pdfLiquidacion.ts` con
    `descargarPDF(payload)` (POST `/api/carbone`, validación de respuesta
    PDF, blob, descarga) y error si la respuesta no es PDF.
  - Archivos previstos: `src/scripts/pdfLiquidacion.ts`
  - Dependencias: Ninguna
  - Riesgos: Ninguno adicional.
  - Validación: `tsc` + caso de error simulado.
  - Criterios de finalización: helper reutilizable que no descarga JSON
    como PDF.
  - Requiere aprobación: Sí

- [x] **TASK-007 — Registrar pendiente y generar PDF al procesar**
  - Requisitos: `REQ-LIQ-007`, `REQ-LIQ-016`
  - Diseño: `DES-002`, `DES-006`
  - Objetivo: en la pantalla de Terminaciones, tras el cálculo exitoso →
    `registrarLiquidacion` (pendiente) y `descargarPDF`.
  - Archivos previstos: `src/app/(home)/procesos/liquidacion/page.tsx`
  - Dependencias: `TASK-003`, `TASK-005`, `TASK-006`
  - Riesgos: Ninguno adicional.
  - Validación: manual → registro pendiente en BD + descarga del PDF.
  - Criterios de finalización: flujo completo con registro y PDF.
  - Requiere aprobación: Sí

- [x] **TASK-008 — Extraer componente `FilaSalario`**
  - Requisitos: Trabajo técnico (justificación: bloque JSX duplicado 6 veces
    en la pantalla de Terminaciones, P13)
  - Diseño: `DES-009`
  - Objetivo: crear `src/components/FilaSalario.tsx` y reemplazar los 6
    bloques repetidos sin cambio de comportamiento.
  - Archivos previstos: `src/components/FilaSalario.tsx`,
    `src/app/(home)/procesos/liquidacion/page.tsx`
  - Dependencias: `TASK-007`
  - Riesgos: regresión visual/funcional de la grilla.
  - Validación: `tsc` + comparación visual de la pantalla.
  - Criterios de finalización: 6 usos del componente, misma funcionalidad.
  - Requiere aprobación: Sí

- [x] **TASK-009 — Pantalla Ver Liquidaciones**
  - Requisitos: `REQ-LIQ-008`, `REQ-LIQ-009`, `REQ-LIQ-010`,
    `REQ-LIQ-012`, `REQ-LIQ-014`, `REQ-LIQ-017`
  - Diseño: `DES-005`
  - Objetivo: crear
    `src/app/(home)/procesos/ver_liquidaciones/page.tsx` con tabla (15
    columnas), check de filtro (inicia pendientes), acciones Ver/Aprobar/
    Borrar según estado, `ModalYesNo` y recarga tras aprobar.
  - Archivos previstos: pantalla nueva
  - Dependencias: `TASK-005`, `TASK-006`
  - Riesgos: UX del filtro en pantallas pequeñas (no bloqueante).
  - Validación: manual → filtro, modales, aprobación (desaparece del
    filtro), borrado, Ver.
  - Criterios de finalización: los 7 requisitos verificados en navegador.
  - Requiere aprobación: Sí

- [x] **TASK-010 — Opción de menú**
  - Requisitos: `REQ-LIQ-015`
  - Diseño: `DES-007`
  - Objetivo: añadir "Ver Liquidaciones" en Procesos.
  - Archivos previstos: `src/components/menu.tsx`
  - Dependencias: `TASK-009`
  - Riesgos: Ninguno.
  - Validación: manual (menú → pantalla).
  - Criterios de finalización: enlace visible y funcional.
  - Requiere aprobación: Sí

- [x] **TASK-011 — Endurecer `/api/carbone`**
  - Requisitos: `REQ-LIQ-N001`, `REQ-LIQ-N002`
  - Diseño: `DES-008`
  - Objetivo: verificar cookie `access_token` (`jose`) → `401` sin sesión;
    eliminar `console.log(body)`.
  - Archivos previstos: `src/app/api/carbone/route.ts`
  - Dependencias: Ninguna
  - Riesgos: romper la descarga de PDF si la validación es incorrecta.
  - Validación: manual sin cookie (`401`) y con cookie (PDF); grep de
    logs.
  - Criterios de finalización: `401` sin sesión y 0 logs del cuerpo.
  - Requiere aprobación: Sí

- [x] **TASK-012 — Eliminar archivos de `doc/`**
  - Requisitos: `REQ-LIQ-N003`
  - Diseño: `DES-009`
  - Objetivo: borrar `doc/page-template.tsx` y `doc/page.tsx`.
  - Archivos previstos: `doc/page-template.tsx`, `doc/page.tsx`
  - Dependencias: Ninguna
  - Riesgos: Ninguno (verificado sin importaciones).
  - Validación: `pnpm exec tsc --noEmit` → 0 errores.
  - Criterios de finalización: compilación TypeScript limpia.
  - Requiere aprobación: Sí

- [x] **TASK-013 — Limpieza de código muerto en `serverAction.ts`**
  - Requisitos: Trabajo técnico (justificación: ~140 líneas comentadas sin
    uso, P13)
  - Diseño: `DES-009`
  - Objetivo: eliminar el bloque comentado (líneas 274-413) y el tipo
    `tablaExtremos` si queda sin uso (verificar con grep antes).
  - Archivos previstos: `src/controller/serverAction.ts`
  - Dependencias: `TASK-002`
  - Riesgos: borrar algo en uso (mitigado con grep previo).
  - Validación: grep sin coincidencias + `tsc`.
  - Criterios de finalización: sin código muerto referenciado.
  - Requiere aprobación: Sí

- [x] **TASK-014 — Quitar referencias a `terminacion_idterminacion`**
  - Requisitos: `REQ-LIQ-018`
  - Diseño: `DES-011`
  - Objetivo: eliminar el campo de
    `src/app/api/empleado/route.ts`, `src/modelos/modelos.ts` y
    `src/app/(home)/procesos/empleados/page.tsx`.
  - Archivos previstos: los 3 indicados
  - Dependencias: Ninguna
  - Riesgos: dejar un punto de referencia sin limpiar (mitigado con grep).
  - Validación: grep 0 coincidencias + `tsc`.
  - Criterios de finalización: el código no referencia el campo.
  - Requiere aprobación: Sí

- [x] **TASK-015 — Migración aditiva (tabla `Liquidacion`)**
  - Requisitos: `REQ-LIQ-007`
  - Diseño: `DES-010`
  - Objetivo: `pnpm exec prisma migrate dev --name crear_tabla_liquidacion`.
  - Archivos previstos: `prisma/migrations/`
  - Dependencias: `TASK-004`
  - Riesgos: `RISK-003` — ejecución sobre la base de datos.
  - Validación: migración aplicada + `prisma migrate status`.
  - Criterios de finalización: tabla creada.
  - Requiere aprobación: Sí, independiente

- [x] **TASK-016 — Migración destructiva (eliminar `Terminacion`)**
  - Requisitos: `REQ-LIQ-018`
  - Diseño: `DES-011`
  - Objetivo: `DROP TABLE Terminacion` y
    `ALTER TABLE Empleado DROP COLUMN terminacion_idterminacion`.
  - Archivos previstos: `prisma/migrations/`
  - Dependencias: `TASK-014`, `TASK-015`
  - Riesgos: `RISK-007` — irreversible (D5: tabla vacía verificada por el
    usuario).
  - Validación: migración aplicada + `tsc` + prueba de contratación.
  - Criterios de finalización: tabla/columna eliminadas y contratación
    funcional.
  - Requiere aprobación: Sí, independiente

- [x] **TASK-017 — Validación transversal**
  - Requisitos: Todos
  - Diseño: Todos
  - Objetivo: `pnpm exec tsc --noEmit` (0 errores),
    `prisma migrate status`, recorrido manual del flujo completo
    (procesar → ver → aprobar → ver PDF; y procesar → ver → borrar).
  - Archivos previstos: Ninguno
  - Dependencias: Todas
  - Riesgos: Ninguno.
  - Validación: evidencia registrada.
  - Criterios de finalización: sin errores y flujo completo verificado.
  - Requiere aprobación: Sí

## Dependencias entre tareas

```text
TASK-001 -> TASK-002 -> TASK-003 -> TASK-007 -> TASK-008
TASK-004 -> TASK-005 -> TASK-007, TASK-009
TASK-006 -> TASK-007, TASK-009
TASK-009 -> TASK-010
TASK-002 -> TASK-013
TASK-004 -> TASK-015 -> TASK-016 (con TASK-014)
Todas -> TASK-017
```

## Seguimiento

| Tarea | Estado | Evidencia | Observaciones |
|---|---|---|---|
| `TASK-001` | Completada | Helper `calcularDiasLaborados` en `src/scripts/tools.ts` + 8 casos PASS (14/12/13/14, futura, mismo día, invertida, excesivo) | |
| `TASK-002` | Completada | Contrato `liquidacionResultado`, `unidad_pago` en input, domingos desde `RegistoPagos`, validación `Σ last_day_work > 0`; denominador sin cambios (grep líneas 1073-1088) | |
| `TASK-003` | Completada | `validarFormulario()` + abortes con toast en la pantalla de Terminaciones | Validación manual pendiente del usuario (E1) |
| `TASK-004` | Completada | `prisma validate` OK; tipos `Liquidacion` generados (rename del engine DLL falló por EPERM: proceso node lo bloquea; el engine de la misma versión sigue en su lugar) | Riesgo: `prisma generate` parcial |
| `TASK-005` | Completada | `src/app/lib/actions/liquidacion.ts` con 4 acciones + `verificarSesion()`; aprobación con `$transaction` + `updateMany` condicionado | |
| `TASK-006` | Completada | `src/scripts/pdfLiquidacion.ts` con validación de `Content-Type: application/pdf` | |
| `TASK-007` | Completada | Flujo procesar: validación → cálculo → `registrarLiquidacion` → `descargarPDF` | Validación manual pendiente del usuario (E1) |
| `TASK-008` | Completada | `src/components/FilaSalario.tsx` + mapa de 6 usos en la pantalla; `ToggleSwitch` fuera del import | Validación manual pendiente del usuario (E1) |
| `TASK-009` | Completada | `src/app/(home)/procesos/ver_liquidaciones/page.tsx`: 15 columnas (las 14 del REQ-LIQ-008 + Total), filtro, acciones, `ModalYesNo` | Validación manual pendiente del usuario (E1) |
| `TASK-010` | Completada | Opción "Ver Liquidaciones" en `src/components/menu.tsx` | Validación manual pendiente del usuario (E1) |
| `TASK-011` | Completada | `/api/carbone` verifica `access_token` (401 sin sesión); `console.log(body)` eliminado (grep 0) | Validación manual pendiente del usuario (E1) |
| `TASK-012` | Completada | `doc/page-template.tsx` y `doc/page.tsx` eliminados (`doc/` está en `.gitignore`, sin imports) | |
| `TASK-013` | Completada | Bloque comentado (líneas 278-417) y tipo `tablaExtremos` eliminados; grep 0 coincidencias | |
| `TASK-014` | Completada | Campo fuera de `api/empleado/route.ts`, `modelos/modelos.ts`, `empleados/page.tsx` (grep 0 en `src/`); `Omit<Empleado,...>` en `guardarEmpleado` hasta la migración destructiva | |
| `TASK-015` | Completada | Migración `20261015005119_crear_tabla_liquidacion` aplicada; `migrate status` OK | |
| `TASK-016` | Completada | Migración `20261015005320_eliminar_catalogo_terminacion` aplicada (DROP TABLE + DROP COLUMN); `Omit` residual limpiado; `prisma generate` regeneró tipos (0 refs a `terminacion`), mismo EPERM del DLL | |
| `TASK-017` | Completada | `tsc --noEmit` = 0 errores; `migrate status` = 9 migraciones, esquema al día; grep 0 refs al catálogo; `prisma generate` completo tras liberar el puerto 3000 (EPERM resuelto); recorrido manual aprobado por el usuario (E1) | Aceptación registrada en `acceptance.md` |
