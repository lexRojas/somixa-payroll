# Tareas de implementación — 008-configuracion-variables-sistema

## Estado

- Estado: Completada
- Fecha: 2026-10-16
- Preparación: Aprobada el 2026-10-16
- Ejecución: `TASK-001` a `TASK-014` implementadas y validadas. Migración aplicada y verificada en la base de datos.

## Tareas

- [x] **TASK-001 — Crear esquema y migración de configuración**
  - Requisitos: `REQ-CFG-004`–`006`, `REQ-CFG-025`–`030`.
  - Diseño: `DES-001`–`005`, `DES-017`.
  - Objetivo: agregar modelos, relaciones opcionales y una migración nueva con la versión inicial y sus siete horarios.
  - Riesgos: cambios de esquema y datos; no modificar migraciones históricas.
  - Validación: revisar esquema, SQL, claves foráneas y semilla.
  - Finalización: esquema y migración representan el modelo aprobado.
  - Control: crear el artefacto no autoriza aplicarlo a una base de datos.

- [x] **TASK-002 — Definir contratos y validaciones compartidas**
  - Requisitos: `REQ-CFG-003`, `REQ-CFG-009`–`015`.
  - Diseño: `DES-003`, `DES-010`, `DES-011`.
  - Objetivo: crear tipos estrictos y validar factores, feriado, horarios, almuerzo, siete días y turnos nocturnos.
  - Validación: casos válidos, límites y errores identificados por campo.
  - Finalización: las entradas producen resultados deterministas sin usar `any`.

- [x] **TASK-003 — Implementar servicio central**
  - Requisitos: `REQ-CFG-002`–`006`, `REQ-CFG-009`–`015`, `REQ-CFG-025`, `REQ-CFG-028`.
  - Diseño: `DES-001`–`003`, `DES-006`, `DES-010`, `DES-011`, `DES-016`.
  - Objetivo: consultar, listar, validar, crear y activar versiones mediante una transacción y contratos serializables.
  - Validación: comprobar versión completa, historial y errores por configuración faltante.
  - Finalización: todo consumidor obtiene la configuración desde un servicio único.

- [x] **TASK-004 — Implementar Server Actions autenticadas**
  - Requisitos: `REQ-CFG-002`, `REQ-CFG-004`–`008`.
  - Diseño: `DES-006`, `DES-007`.
  - Objetivo: exponer consulta, historial y guardado verificando JWT y registrando al usuario autenticado.
  - Riesgos: exposición de información o mutaciones sin sesión.
  - Validación: usuario autenticado aceptado y usuario sin sesión rechazado.
  - Finalización: las acciones son tipadas, seguras y no registran cuerpos completos.

- [x] **TASK-005 — Crear pantalla y menú**
  - Requisitos: `REQ-CFG-001`–`005`, `REQ-CFG-008`–`015`.
  - Diseño: `DES-008`–`011`.
  - Objetivo: crear `/configuracion/variables`, formulario, versión vigente, historial de solo lectura y menú.
  - Validación: navegación, campos, mensajes, guardado e historial.
  - Finalización: un usuario autenticado puede crear una versión válida y consultar las anteriores.

- [x] **TASK-006 — Crear utilidad de precarga semanal**
  - Requisitos: `REQ-CFG-012`, `REQ-CFG-015`–`018`.
  - Diseño: `DES-011`, `DES-012`.
  - Objetivo: relacionar cada fecha con su día real y producir entrada, salida, almuerzo y asistencia inicial.
  - Validación: semana que cruce meses y días laborables/no laborables.
  - Finalización: el horario no depende de la posición de la fecha en el periodo.

- [x] **TASK-007 — Integrar precarga en Planilla Individual**
  - Requisitos: `REQ-CFG-013`, `REQ-CFG-016`, `REQ-CFG-018`, `REQ-CFG-028`.
  - Diseño: `DES-011`, `DES-012`, `DES-016`.
  - Objetivo: sustituir el horario fijo, conservar almuerzos decimales y permitir turnos nocturnos.
  - Validación: apertura, restablecimiento, edición local y bloqueo sin configuración.
  - Finalización: cada fecha usa su horario vigente por día real.

- [x] **TASK-008 — Integrar precarga en Planilla Masiva**
  - Requisitos: `REQ-CFG-013`, `REQ-CFG-017`, `REQ-CFG-018`, `REQ-CFG-028`.
  - Diseño: `DES-011`, `DES-012`, `DES-016`.
  - Objetivo: aplicar la configuración al iniciar, cambiar periodo y restablecer la digitación masiva.
  - Validación: cambios de periodo, edición local, decimales, turnos nocturnos y bloqueo.
  - Finalización: cada fecha usa su horario vigente por día real.

- [x] **TASK-009 — Integrar planilla semanal**
  - Requisitos: `REQ-CFG-019`, `REQ-CFG-023`–`026`, `REQ-CFG-028`, `REQ-CFG-030`.
  - Diseño: `DES-013`–`017`.
  - Objetivo: fijar una versión, usar sus factores y feriado, y asociarla con `LibroSalarios`.
  - Riesgos: sustituir constantes `8` ajenas a feriados o borrar registros antes del bloqueo.
  - Validación: cálculo controlado, referencia persistida y revisión de constantes conservadas.
  - Finalización: todo el proceso semanal utiliza una única versión trazable.

- [x] **TASK-010 — Integrar planilla quincenal**
  - Requisitos: `REQ-CFG-020`, `REQ-CFG-023`–`026`, `REQ-CFG-028`, `REQ-CFG-030`.
  - Diseño: `DES-013`–`017`.
  - Objetivo: fijar una versión y usarla en factores, feriado y registros salariales.
  - Validación: cálculo controlado, referencia persistida y bloqueo temprano.
  - Finalización: todo el cálculo quincenal utiliza una única versión.

- [x] **TASK-011 — Integrar cálculo CCSS**
  - Requisitos: `REQ-CFG-021`, `REQ-CFG-023`–`025`, `REQ-CFG-027`, `REQ-CFG-028`, `REQ-CFG-030`.
  - Diseño: `DES-013`–`017`.
  - Objetivo: usar una versión fija y asociarla con `LibroSalariosCCSS`.
  - Validación: cálculo controlado, referencia persistida, constantes conservadas y bloqueo temprano.
  - Finalización: los registros CCSS identifican la versión utilizada.

- [x] **TASK-012 — Integrar script alternativo CCSS**
  - Requisitos: `REQ-CFG-022`–`025`, `REQ-CFG-028`.
  - Diseño: `DES-013`–`016`.
  - Objetivo: eliminar factores locales duplicados y usar una configuración fija durante toda la ejecución.
  - Validación: revisión del script y ejecución controlada cuando corresponda.
  - Finalización: el script usa el servicio central y bloquea sin configuración.

- [x] **TASK-013 — Generar Prisma y validar estáticamente**
  - Requisitos: todos.
  - Diseño: todos.
  - Objetivo: generar el cliente y comprobar TypeScript, formato del diff, duplicados y constantes preservadas.
  - Validación: `pnpm exec prisma generate --sql`, `pnpm exec tsc --noEmit`, `git diff --check` y comprobación de lint compatible.
  - Finalización: validaciones sin errores o limitaciones documentadas.

- [x] **TASK-014 — Aplicar y verificar la migración**
  - Requisitos: `REQ-CFG-029`, `REQ-CFG-030`.
  - Diseño: `DES-004`, `DES-005`, `DES-017`.
  - Objetivo: aplicar la migración y verificar la versión inicial, siete horarios y compatibilidad histórica.
  - Dependencia: autorización específica para migraciones y cambios de datos.
  - Validación: consulta estructural y funcional con datos ficticios o anonimizados.
  - Finalización: la base contiene la semilla aprobada sin alterar montos históricos.

## Dependencias entre tareas

```text
TASK-001 -> TASK-002 -> TASK-003 -> TASK-004 -> TASK-005
                    \-> TASK-006 -> TASK-007
                                 \-> TASK-008
TASK-003 -> TASK-009
         \-> TASK-010
         \-> TASK-011
         \-> TASK-012
TASK-001..TASK-012 -> TASK-013
TASK-001 + autorización expresa -> TASK-014
```

## Cobertura resumida

| Grupo | Tareas |
|---|---|
| Persistencia y versionado | `TASK-001`, `TASK-003`, `TASK-014` |
| Validación y seguridad | `TASK-002`, `TASK-004` |
| Pantalla y menú | `TASK-005` |
| Horario y precarga | `TASK-006`–`TASK-008` |
| Cálculos salariales | `TASK-009`–`TASK-012` |
| Validación transversal | `TASK-013` |

## Riesgos

- La migración no puede ejecutarse sin autorización específica.
- La generación de Prisma puede revelar incompatibilidades de relaciones.
- Los cálculos deben bloquear antes de eliminar registros existentes.
- El script CCSS puede requerir un contrato distinto al de Client Components.
- No se ha identificado una suite automatizada existente; será necesaria validación manual.

## Seguimiento

| Tarea | Estado | Evidencia | Observaciones |
|---|---|---|---|
| `TASK-001`–`TASK-014` | Completada | `prisma validate`, `prisma generate`, `prisma migrate deploy`, `tsc --noEmit` (0 errores), `git diff --check` limpio, verificación de datos en BD exitosa | Migración aplicada y verificada: versión 1, 7 horarios, semilla inicial correcta, retrocompatibilidad preservada. |

## Preguntas abiertas

No quedan preguntas abiertas.
