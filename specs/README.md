# Desarrollo dirigido por especificaciones

Este directorio define un proceso SDD neutral y liviano para los cambios del
proyecto. Los requisitos se redactan mediante EARS y cada etapa requiere
aprobación humana.

## Organización

```text
specs/
├── constitution.md
├── templates/
├── active/
└── archive/
```

- `constitution.md`: principios obligatorios del proceso.
- `templates/`: documentos base para un cambio.
- `active/`: cambios propuestos o en ejecución.
- `archive/`: cambios concluidos, validados y archivados.

## Estructura de un cambio

```text
specs/active/NNN-nombre-del-cambio/
├── plan.md
├── specification.md
├── design.md
├── tasks.md
└── acceptance.md
```

- `NNN` es un número secuencial de tres dígitos.
- El nombre debe ser breve, descriptivo y estar en `kebab-case`.
- No se reutilizan identificadores archivados.

## Flujo

Una especificación nueva se inicia con:

```text
/new-spec descripción del cambio
```

El proceso avanza por etapas. Todas las preguntas de una etapa se presentan
juntas y numeradas. Una aprobación autoriza guardar el documento de esa etapa
y preparar la siguiente sin pedir permisos por cada acción intermedia.

1. **Planificar:** presentar objetivo preliminar, alcance, etapas y preguntas
   abiertas; después de su aprobación, crear `plan.md`.
2. **Especificar:** presentar requisitos EARS, reglas y criterios; después de
   su aprobación, crear `specification.md`.
3. **Diseñar:** presentar decisiones, archivos, contratos y riesgos; después de
   su aprobación, crear `design.md`.
4. **Planificar tareas:** presentar tareas pequeñas y trazables; después de su
   aprobación, crear `tasks.md`.
5. **Planificar pruebas:** presentar escenarios, validaciones y evidencias;
   después de su aprobación, crear `acceptance.md`.
6. **Revisar preparación:** comprobar trazabilidad, preguntas y riesgos. La
   especificación queda lista, pero aún no autoriza cambios de código.
7. **Implementar y probar:** ejecutar únicamente después de una aprobación
   explícita que indique el alcance autorizado.
8. **Archivar:** mover la carpeta completa a `archive/` cuando el usuario
   apruebe el cierre.

## Estados permitidos

- `Borrador`
- `En revisión`
- `Aprobado`
- `En implementación`
- `En validación`
- `Aceptado`
- `Archivado`
- `Rechazado`

## Trazabilidad

Cada requisito debe estar relacionado con diseño, tareas y criterios de
aceptación:

| Requisito | Diseño | Tarea | Criterio | Estado |
|---|---|---|---|---|
| `REQ-XXX-001` | `DES-001` | `TASK-001` | `AC-001` | Pendiente |

Una tarea sin requisito asociado debe justificarse como trabajo técnico. Un
requisito no está terminado mientras no tenga evidencia de aceptación.

## Requisitos EARS

Los patrones y reglas se encuentran en
`.opencode/skills/sdd-workflow/references/ears.md`. Cada requisito expresa una
sola obligación y usa un identificador único con el formato:

```text
REQ-<DOMINIO>-<SECUENCIA>
```

Ejemplo:

```text
REQ-AUTH-001

Cuando un usuario proporcione credenciales válidas, el sistema deberá crear
una sesión autenticada y redirigirlo a la página principal.
```

## Cambios de alcance

Si durante la implementación aparece una necesidad no contemplada:

1. detener la tarea afectada;
2. documentar el cambio propuesto;
3. actualizar requisitos, diseño, tareas y trazabilidad;
4. solicitar aprobación antes de continuar.

La implementación nunca redefine silenciosamente la especificación.
