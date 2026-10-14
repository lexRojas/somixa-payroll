# Instrucciones para agentes

## Alcance

Estas instrucciones aplican a todo el repositorio. Un archivo `AGENTS.md` ubicado
en una carpeta descendiente puede añadir reglas más específicas para esa parte
del proyecto, pero no debe debilitar las reglas de seguridad y aprobación de
este documento.

## Regla principal de aprobación

Antes de realizar cualquier acción, el agente debe explicar claramente qué va
a hacer, qué archivos o recursos afectará y con qué propósito. Debe esperar la
aprobación explícita del usuario antes de:

- leer archivos adicionales o ampliar una investigación;
- crear, editar, mover o eliminar archivos;
- ejecutar comandos, validaciones, scripts o servidores;
- instalar, actualizar o eliminar dependencias;
- ejecutar operaciones de Prisma, SQL o migraciones;
- realizar operaciones Git;
- acceder a servicios externos.

La aprobación de una etapa no autoriza acciones de etapas posteriores. Si el
alcance cambia, se debe solicitar una nueva aprobación.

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

Los comandos se ejecutan únicamente con aprobación explícita:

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

1. Especificar el problema, objetivo y alcance.
2. Redactar requisitos verificables usando EARS.
3. Resolver preguntas abiertas y obtener aprobación de la especificación.
4. Diseñar la solución y obtener aprobación.
5. Crear tareas trazables.
6. Implementar una tarea aprobada a la vez.
7. Validar los criterios de aceptación.
8. Archivar la especificación con aprobación.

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
