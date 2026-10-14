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

Antes de cada acción, informa al usuario:

- la etapa que se realizará;
- los archivos que se leerán o modificarán;
- los comandos que se ejecutarían;
- el resultado esperado y los riesgos relevantes.

Espera aprobación explícita. Una aprobación no se extiende a la siguiente
etapa ni a un alcance nuevo.

## Flujo

### 1. Clasificar el cambio

Determina si la solicitud es funcional, técnica, correctiva o documental. Los
cambios funcionales y transversales requieren el flujo completo. Una corrección
trivial puede usar documentos reducidos, pero conserva trazabilidad mínima.

### 2. Proponer la especificación

- Busca el siguiente número secuencial sin reutilizar números archivados.
- Propón un nombre `NNN-kebab-case`.
- Explica el alcance inicial.
- Solicita aprobación antes de crear la carpeta o leer contexto adicional.

### 3. Especificar

- Copia conceptualmente `specs/templates/specification-template.md`.
- Separa problema y objetivo de la solución técnica.
- Redacta cada requisito con un identificador único y un patrón EARS.
- Define alcance incluido y excluido, reglas de negocio, errores y privacidad.
- Rechaza términos ambiguos o conviértelos en métricas observables.
- Mantén preguntas abiertas visibles.
- Solicita aprobación de la especificación.

No diseñes ni implementes mientras existan ambigüedades críticas.

### 4. Diseñar

- Usa `specs/templates/design-template.md`.
- Relaciona cada decisión `DES-*` con requisitos aprobados.
- Identifica archivos, contratos, datos, seguridad, alternativas y riesgos.
- Para cambios internos de Next.js, evalúa Server Components y Server Actions.
- Conserva Route Handlers cuando exista un consumidor HTTP externo, webhook,
  descarga u otra necesidad de endpoint explícito.
- Solicita aprobación del diseño.

### 5. Planificar tareas

- Usa `specs/templates/tasks-template.md`.
- Crea tareas pequeñas, ordenadas y verificables.
- Relaciona cada tarea con requisitos y decisiones.
- Incluye validación y criterio de finalización.
- Solicita aprobación antes de ejecutar cada tarea.

### 6. Implementar

- Modifica únicamente el alcance de la tarea aprobada.
- Detente si aparece un requisito nuevo o una contradicción.
- Propón la actualización de la especificación antes de ampliar el alcance.
- No marques tareas como terminadas sin evidencia.

### 7. Validar y aceptar

- Usa `specs/templates/acceptance-template.md`.
- Relaciona criterios `AC-*` con requisitos `REQ-*`.
- Registra comandos o procedimientos realmente ejecutados y sus resultados.
- Declara validaciones omitidas y riesgos pendientes.
- Solicita al usuario la decisión de aceptación.

### 8. Archivar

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
- siguiente etapa propuesta, sin ejecutarla hasta recibir aprobación.
