---
name: SDD Workflow
description: Gestiona cambios funcionales mediante SDD, requisitos EARS, trazabilidad y aprobación humana por etapas
---

# Flujo SDD del proyecto

Usa este skill para proponer, especificar, diseñar, planificar, implementar,
validar o archivar cambios del proyecto.

## Fuentes obligatorias

Antes de trabajar con una especificación:

1. Lee `references/ears.md`.
2. Lee `specs/README.md` desde la raíz del repositorio.
3. Lee `specs/constitution.md`.
4. Revisa únicamente los documentos del cambio activo necesarios para la etapa
   aprobada.

## Regla de aprobación

Trabaja con una aprobación por etapa. Antes de cada etapa, presenta en un solo
bloque:

- objetivo y entregable;
- lecturas, archivos y comandos previstos;
- riesgos y supuestos;
- todas las preguntas abiertas, numeradas como `P1`, `P2`, `P3`, etc.

Espera una aprobación explícita para la etapa completa. Después de recibirla,
realiza sin interrupciones las acciones no destructivas anunciadas, guarda el
documento aprobado y presenta la etapa siguiente. No solicites permisos
separados para cada archivo, lectura o validación ya incluida.

Solicita una aprobación independiente ante cambios de alcance, secretos,
dependencias, migraciones, SQL, acciones destructivas, recursos externos,
implementación o despliegue. Interrumpe una etapa únicamente por un riesgo de
seguridad, pérdida de datos o bloqueo real.

## Flujo

### 1. Iniciar y planificar

Determina si la solicitud es funcional, técnica, correctiva o documental. Los
cambios funcionales y transversales requieren el flujo completo. Una corrección
trivial puede usar documentos reducidos, pero conserva trazabilidad mínima.

- Busca el siguiente número secuencial sin reutilizar números archivados.
- Propón un nombre `NNN-kebab-case`.
- Realiza la investigación inicial de solo lectura autorizada por `/new-spec`.
- Presenta el plan inicial, alcance preliminar, etapas, riesgos, supuestos y
  preguntas abiertas numeradas.
- No crees la carpeta hasta que el plan sea aprobado.
- Después de la aprobación, crea la carpeta y guarda `plan.md`; a continuación,
  prepara y presenta la etapa de requisitos.

### 2. Especificar requisitos

- Copia conceptualmente `specs/templates/specification-template.md`.
- Separa problema y objetivo de la solución técnica.
- Redacta cada requisito con un identificador único y un patrón EARS.
- Define alcance incluido y excluido, reglas de negocio, errores y privacidad.
- Rechaza términos ambiguos o conviértelos en métricas observables.
- Agrupa y numera todas las preguntas abiertas.
- Presenta los requisitos en pantalla antes de guardarlos.
- Después de la aprobación, guarda `specification.md` y presenta el diseño.

No diseñes ni implementes mientras existan ambigüedades críticas.

### 3. Diseñar

- Usa `specs/templates/design-template.md`.
- Relaciona cada decisión `DES-*` con requisitos aprobados.
- Identifica archivos, contratos, datos, seguridad, alternativas y riesgos.
- Para cambios internos de Next.js, evalúa Server Components y Server Actions.
- Conserva Route Handlers cuando exista un consumidor HTTP externo, webhook,
  descarga u otra necesidad de endpoint explícito.
- Presenta decisiones y dudas numeradas en pantalla.
- Después de la aprobación, guarda `design.md` y presenta las tareas.

### 4. Planificar tareas

- Usa `specs/templates/tasks-template.md`.
- Crea tareas pequeñas, ordenadas y verificables.
- Relaciona cada tarea con requisitos y decisiones.
- Incluye validación y criterio de finalización.
- Presenta las tareas y dependencias en pantalla.
- Después de la aprobación, guarda `tasks.md` y presenta el plan de pruebas.

### 5. Planificar pruebas y aceptación

- Usa `specs/templates/acceptance-template.md`.
- Define escenarios, comandos o procedimientos y evidencia esperada.
- Relaciona criterios `AC-*` con requisitos `REQ-*`.
- Presenta todas las dudas numeradas.
- Después de la aprobación, guarda `acceptance.md` y realiza la revisión de
  preparación.

### 6. Revisar preparación

- Verifica trazabilidad completa entre plan, requisitos, diseño, tareas y
  criterios de aceptación.
- Enumera preguntas, riesgos, dependencias y validaciones pendientes.
- Presenta un resumen final en pantalla.
- Declara la especificación lista solo cuando no queden bloqueos.
- Solicita aprobación independiente antes de implementar y probar.

### 7. Implementar

- Modifica únicamente el alcance de la tarea aprobada.
- Detente si aparece un requisito nuevo o una contradicción.
- Propón la actualización de la especificación antes de ampliar el alcance.
- No marques tareas como terminadas sin evidencia.
- Ejecuta las tareas y validaciones incluidas en la etapa de implementación
  aprobada sin pedir permisos repetidos.

### 8. Validar y aceptar

- Registra comandos o procedimientos realmente ejecutados y sus resultados.
- Declara validaciones omitidas y riesgos pendientes.
- Solicita al usuario la decisión de aceptación.

### 9. Archivar

Solo después de la aceptación explícita, propón mover la carpeta completa desde
`specs/active/` a `specs/archive/`. No archives cambios incompletos o rechazados
sin registrar su estado.

## Revisión EARS

Antes de presentar requisitos, confirma que cada uno:

- expresa una sola obligación;
- tiene actor del sistema, disparador o estado cuando corresponde;
- produce una respuesta observable;
- evita detalles de implementación innecesarios;
- evita lenguaje subjetivo sin métrica;
- puede relacionarse con al menos un criterio de aceptación.

## Resultado esperado

Al finalizar una etapa, informa brevemente:

- documentos creados o actualizados;
- requisitos y decisiones afectados;
- validaciones realizadas o pendientes;
- preguntas abiertas numeradas;
- siguiente etapa que se preparará después de aprobar la actual.
