# Instrucciones para agentes

## Alcance

Estas instrucciones aplican a todo el repositorio. Un archivo `AGENTS.md` ubicado
en una carpeta descendiente puede añadir reglas más específicas para esa parte
del proyecto, pero no debe debilitar las reglas de seguridad y aprobación de
este documento.

## Autorización y aprobaciones

Una solicitud directa del usuario constituye autorización para ejecutar las
acciones expresamente solicitadas. El agente debe informar brevemente lo que
hará y proceder sin pedir una confirmación redundante. Esto aplica, por ejemplo,
a lecturas, diagnósticos, ediciones concretas, ejecución o detención del
proyecto y validaciones no destructivas.

Las aprobaciones por etapas se reservan para el ciclo de una especificación:

- plan y preguntas abiertas;
- requisitos EARS;
- diseño técnico;
- tareas de implementación;
- implementación;
- pruebas y aceptación.

Antes de cada etapa de una especificación, el agente debe presentar en un solo
bloque el objetivo, entregable, alcance, riesgos y preguntas abiertas
numeradas. La aprobación autoriza todas las acciones no destructivas incluidas
en esa etapa; no se deben pedir permisos repetidos por cada archivo o comando.

Fuera del flujo de especificaciones, solo se requiere una aclaración o
aprobación adicional cuando la solicitud sea ambigua con impacto material o
antes de:

- leer secretos o datos sensibles;
- instalar, actualizar o eliminar dependencias;
- ejecutar migraciones, SQL o cambios de datos;
- realizar acciones destructivas o difíciles de revertir;
- publicar, desplegar, hacer `push` o modificar recursos externos.

Si aparecen dudas durante una especificación, deben agruparse y presentarse
numeradas. Solo se debe interrumpir inmediatamente ante un riesgo de seguridad,
pérdida de datos o bloqueo que impida continuar.

## Contexto del proyecto

SOMIXA es una aplicación de administración de planillas y recursos humanos. El
idioma funcional predominante es español.

Tecnologías principales:

- Next.js 16 con App Router.
- React 19.
- TypeScript en modo estricto.
- Prisma 6 y MySQL.
- Tailwind CSS 3.
- pnpm como gestor de paquetes.

Estructura relevante:

- `src/app/`: páginas, layouts y Route Handlers.
- `src/components/`: componentes compartidos.
- `src/controller/`: clientes y funciones de interacción con endpoints.
- `src/modelos/`: modelos y tipos adicionales.
- `src/scripts/`: reportes, correo y utilidades.
- `prisma/`: esquema, migraciones y consultas SQL.
- `specs/`: especificaciones, diseños, tareas y evidencias de aceptación.
- `.opencode/skills/`: skills locales de OpenCode.

## Comandos conocidos

Los comandos se ejecutan cuando el usuario los solicita directamente o cuando
están incluidos en una etapa aprobada de una especificación:

```bash
pnpm dev
pnpm build
pnpm start
pnpm lint
```

Consideraciones:

- `pnpm build` ejecuta `prisma generate --sql` antes de `next build`.
- El script `pnpm lint` utiliza `next lint` y debe comprobarse su compatibilidad
  con la versión instalada de Next.js.
- Actualmente no hay una suite de pruebas automatizadas identificada.
- No se debe afirmar que una validación fue exitosa si no se ejecutó.

## Desarrollo dirigido por especificaciones

Todo cambio funcional o transversal debe seguir el proceso descrito en
`specs/README.md`:

1. Presentar el plan inicial y preguntas abiertas numeradas.
2. Redactar requisitos verificables usando EARS.
3. Diseñar la solución.
4. Crear tareas trazables.
5. Preparar el plan de pruebas y aceptación.
6. Confirmar que la especificación está lista para implementación.
7. Implementar y validar dentro de etapas expresamente aprobadas.
8. Archivar la especificación con aprobación.

Usar `/new-spec <descripción>` para iniciar una especificación nueva. Durante
este flujo, cada etapa se presenta completa en pantalla y se aprueba una sola
vez. La aprobación permite guardar esa etapa y preparar la siguiente, pero no
autoriza implementar código hasta superar la revisión de preparación.

Se debe mantener la trazabilidad:

```text
Requisito -> diseño -> tarea -> implementación -> criterio de aceptación
```

No se debe implementar un requisito ambiguo, no aprobado o fuera del alcance.

## Requisitos EARS

Los requisitos deben:

- tener un identificador único, por ejemplo `REQ-PAY-001`;
- expresar una sola obligación verificable;
- utilizar uno de los patrones EARS documentados en
  `.opencode/skills/sdd-workflow/references/ears.md`;
- evitar términos subjetivos sin una métrica, como "rápido", "fácil",
  "adecuado" o "amigable";
- estar relacionados con criterios de aceptación y tareas.

## Convenciones de implementación

- Mantener TypeScript estricto y evitar `any` salvo justificación documentada.
- Usar el alias `@/*` para importaciones desde `src` cuando mejore la claridad.
- Respetar la organización y estilo del código cercano.
- Mantener Prisma y secretos exclusivamente en código de servidor.
- Para arquitectura nueva, preferir:
  - Server Components o servicios de servidor para consultas internas;
  - Server Actions para mutaciones internas;
  - Route Handlers para integraciones, webhooks, archivos o APIs que deban ser
    consumidas externamente.
- Las Server Actions y los Route Handlers deben validar autenticación,
  autorización y entradas; su ubicación en el servidor no sustituye estas
  validaciones.
- Evitar duplicar reglas de negocio. Extraer servicios compartidos cuando una
  operación sea usada por más de una interfaz.
- No modificar migraciones históricas. Todo cambio de esquema requiere una
  especificación y aprobación expresa.

## Seguridad y privacidad

El repositorio procesa información sensible de empleados, salarios,
deducciones, bancos y usuarios.

- No leer ni mostrar archivos `.env` sin autorización expresa y una necesidad
  justificada.
- Nunca guardar secretos, contraseñas, tokens o datos personales reales en
  código, especificaciones, memoria, pruebas o mensajes.
- No registrar cuerpos completos que puedan contener información sensible.
- Usar datos ficticios y anonimizados en ejemplos.
- Revisar autenticación y autorización en cualquier cambio de API o Server
  Action.

## Cambios y validación

- Realizar cambios mínimos y enfocados en la tarea aprobada.
- No revertir ni sobrescribir trabajo ajeno.
- Informar archivos modificados y validaciones realizadas.
- Si una validación no puede ejecutarse, declararlo junto con el riesgo
  pendiente.
- Actualizar `MEMORY.md` solo cuando cambie información estable del proyecto;
  no usarlo como bitácora de sesión.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
