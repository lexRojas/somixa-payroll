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
├── specification.md
├── design.md
├── tasks.md
└── acceptance.md
```

- `NNN` es un número secuencial de tres dígitos.
- El nombre debe ser breve, descriptivo y estar en `kebab-case`.
- No se reutilizan identificadores archivados.

## Flujo

1. **Proponer:** explicar el problema, resultado esperado y límites.
2. **Especificar:** copiar `specification-template.md` y redactar requisitos
   EARS verificables.
3. **Aclarar:** resolver preguntas, supuestos y casos límite.
4. **Aprobar la especificación:** no diseñar una solución no aprobada.
5. **Diseñar:** copiar `design-template.md` y relacionar decisiones con
   requisitos.
6. **Aprobar el diseño:** confirmar alcance, riesgos y estrategia de validación.
7. **Planificar tareas:** copiar `tasks-template.md`; cada tarea debe ser pequeña
   y trazable.
8. **Implementar:** ejecutar una tarea aprobada a la vez.
9. **Aceptar:** copiar `acceptance-template.md`, validar criterios y registrar
   evidencia.
10. **Archivar:** mover la carpeta completa a `archive/` únicamente cuando el
    usuario apruebe el cierre.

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
