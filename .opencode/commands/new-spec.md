---
description: Inicia una especificación SDD guiada por etapas
---

Inicia una nueva especificación SDD para la siguiente solicitud:

$ARGUMENTS

Carga el skill `sdd-workflow` y sigue las reglas de `AGENTS.md`,
`specs/README.md` y `specs/constitution.md`.

La invocación de `/new-spec` autoriza la etapa inicial de descubrimiento de
solo lectura necesaria para:

1. determinar el siguiente identificador disponible;
2. localizar el contexto mínimo relevante;
3. preparar el plan inicial;
4. presentar todas las preguntas abiertas numeradas.

No pidas aprobación por cada lectura de esta etapa. No crees archivos, no
ejecutes comandos que modifiquen el entorno y no implementes código durante el
descubrimiento inicial.

Presenta las etapas en este orden:

1. Plan inicial.
2. Requisitos EARS.
3. Diseño técnico.
4. Tareas de implementación.
5. Plan de pruebas y aceptación.
6. Revisión de preparación para implementación.

En cada etapa:

- muestra el borrador completo en pantalla;
- agrupa las dudas como `P1`, `P2`, `P3`, etc.;
- permite que el usuario responda por número;
- solicita una sola aprobación para toda la etapa;
- después de aprobarse, guarda su documento y prepara la etapa siguiente sin
  pedir permisos intermedios;
- detente ante cambios de alcance, acciones destructivas, secretos,
  migraciones, SQL o riesgos de pérdida de datos.

No implementes ni ejecutes pruebas hasta que las cinco etapas documentales
estén aprobadas, la revisión de preparación no tenga bloqueos y el usuario
autorice explícitamente la implementación y las pruebas.
