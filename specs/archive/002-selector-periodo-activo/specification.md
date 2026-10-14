# Especificación: 002 Selector global de periodo activo

## Metadatos

- Estado: Aprobado
- Tipo: Funcional y transversal
- Responsable: Usuario
- Fecha: 2026-10-14
- Plan relacionado: `plan.md`

## Solicitud original

Convertir `InfoPeriodo.tsx`, utilizado por el layout principal, en un selector
de los periodos existentes. El selector debe iniciar en el periodo activo,
presentar cada periodo con su identificador y rango de fechas, y fijar como
activo el periodo elegido.

## Alcance funcional

- Consultar todos los periodos.
- Orden ascendente, del más antiguo al más nuevo.
- Preseleccionar el periodo activo.
- Formato exacto de las opciones.
- Cambio global y transaccional del periodo activo.
- Manejo de éxito y de error.

## Requisitos EARS

### REQ-PERIODO-001: Cargar periodos

**Patrón EARS:** Dirigido por evento

> Cuando un usuario autenticado cargue el grupo principal de rutas, el sistema deberá consultar todos los periodos de pago y ordenarlos por fecha inicial de forma ascendente.

### REQ-PERIODO-002: Presentar opciones

**Patrón EARS:** Dirigido por evento

> Cuando el sistema cargue un periodo disponible, el sistema deberá mostrar una opción con el identificador del periodo, la fecha inicial en formato `DD/MM/YYYY`, la palabra `al` y la fecha final en el mismo formato.

Ejemplo:

```text
PLA3926 - 25/09/2026 al 01/10/2026
```

### REQ-PERIODO-003: Preseleccionar el periodo activo

**Patrón EARS:** Dirigido por evento

> Cuando exista un periodo de pago abierto, el sistema deberá preseleccionar ese periodo en el selector.

### REQ-PERIODO-004: Selector sin periodo activo

**Patrón EARS:** Comportamiento no deseado

> Si ninguno de los periodos está abierto, el sistema deberá mostrar el selector sin selección y el mensaje `Seleccione un periodo`, sin activar automáticamente ningún periodo.

### REQ-PERIODO-005: Activar el periodo seleccionado

**Patrón EARS:** Dirigido por evento

> Cuando un usuario autenticado seleccione un periodo diferente al activo, el sistema deberá desactivar todos los demás periodos y activar el periodo seleccionado dentro de una operación transaccional.

### REQ-PERIODO-006: Conservar el periodo activo ante errores

**Patrón EARS:** Comportamiento no deseado

> Si la operación para cambiar el periodo activo no se completa correctamente, el sistema deberá mantener el periodo anterior activo, restaurar el periodo seleccionado anterior y mostrar `No fue posible cambiar el periodo activo`.

### REQ-PERIODO-007: Actualizar la interfaz

**Patrón EARS:** Dirigido por evento

> Cuando el periodo seleccionado se active correctamente, el sistema deberá actualizar la interfaz para reflejar el nuevo periodo activo.

### REQ-PERIODO-008: Prevenir cambios simultáneos

**Patrón EARS:** Comportamiento no deseado

> Si otro usuario cambia el periodo activo mientras este usuario tiene el selector abierto, el sistema deberá mostrar como activo el periodo almacenado más recientemente después de la siguiente actualización de la interfaz.

## Criterios de aceptación propuestos

- **AC-001:** Los periodos aparecen del más antiguo al más nuevo.
- **AC-002:** Cada opción cumple literalmente el formato solicitado.
- **AC-003:** El periodo `abierto` aparece preseleccionado.
- **AC-004:** Sin periodo abierto aparece `Seleccione un periodo`.
- **AC-005:** La selección desactiva todos los demás periodos y activa el elegido.
- **AC-006:** Tras una falla, el periodo anterior permanece activo y el selector regresa a él.
- **AC-007:** Tras el éxito, la interfaz refleja el nuevo periodo activo.
- **AC-008:** No cambian cálculos, catálogos ni esquema.

## Trazabilidad

| Requisito | Criterio de aceptación | Diseño | Tarea |
|---|---|---|---|
| `REQ-PERIODO-001` | `AC-001` | Pendiente | Pendiente |
| `REQ-PERIODO-002` | `AC-002` | Pendiente | Pendiente |
| `REQ-PERIODO-003` | `AC-003` | Pendiente | Pendiente |
| `REQ-PERIODO-004` | `AC-004` | Pendiente | Pendiente |
| `REQ-PERIODO-005` | `AC-005` | Pendiente | Pendiente |
| `REQ-PERIODO-006` | `AC-006` | Pendiente | Pendiente |
| `REQ-PERIODO-007` | `AC-007` | Pendiente | Pendiente |
| `REQ-PERIODO-008` | `AC-008` | Pendiente | Pendiente |

## Preguntas abiertas

No hay preguntas abiertas para esta etapa.

## Aprobación

- Aprobado por: Usuario
- Fecha: 2026-10-14
- Observaciones: Etapa de requisitos aprobada sin preguntas abiertas.
