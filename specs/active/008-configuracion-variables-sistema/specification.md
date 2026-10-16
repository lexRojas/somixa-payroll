# Especificación — 008-configuracion-variables-sistema

## Estado

- Estado: Aprobado
- Fecha: 2026-10-16

## Problema

Los factores de horas extras, dobles y triples, las horas reconocidas por
feriado y el horario estándar están repetidos como constantes en varios
procesos. Esto dificulta cambiar las reglas, auditar qué valores se utilizaron
y garantizar consistencia entre planilla semanal, quincenal y CCSS.

## Objetivo

Administrar estas variables mediante una pantalla autenticada, con versiones
inmutables, horario semanal, soporte de turnos nocturnos y trazabilidad desde
los libros salariales.

## Requisitos EARS

| ID | Patrón | Requisito | Criterio |
|---|---|---|---|
| `REQ-CFG-001` | Ubicuo | El sistema deberá mostrar un menú principal `Configuración` con una opción `Variables del sistema` que navegue a `/configuracion/variables`. | `AC-001` |
| `REQ-CFG-002` | Evento | Cuando un usuario abra `Variables del sistema`, el sistema deberá mostrar los factores, horas de feriado y horario semanal de la versión vigente. | `AC-002` |
| `REQ-CFG-003` | Ubicuo | El sistema deberá permitir configurar para cada día de lunes a domingo si es laborable, su hora de entrada, hora de salida y horas decimales de almuerzo. | `AC-003` |
| `REQ-CFG-004` | Evento | Cuando un usuario guarde una configuración válida, el sistema deberá crear una versión nueva e inmutable y establecerla inmediatamente como vigente. | `AC-004` |
| `REQ-CFG-005` | Ubicuo | El sistema deberá permitir consultar las versiones anteriores sin permitir editarlas, eliminarlas, restaurarlas ni reactivarlas. | `AC-005` |
| `REQ-CFG-006` | Evento | Cuando se cree una versión, el sistema deberá registrar su número, fecha, hora y usuario responsable. | `AC-006` |
| `REQ-CFG-007` | No deseado | Si un usuario no tiene una sesión válida, el sistema deberá impedir consultar o modificar las variables del sistema. | `AC-007` |
| `REQ-CFG-008` | Estado | Mientras un usuario tenga una sesión válida, el sistema deberá permitirle consultar y guardar configuraciones independientemente de su perfil. | `AC-008` |
| `REQ-CFG-009` | No deseado | Si un factor es menor que `0.01` o mayor que `10.00`, el sistema deberá rechazar el guardado e identificar el campo inválido. | `AC-009` |
| `REQ-CFG-010` | No deseado | Si el factor extra es mayor que el doble o el factor doble es mayor que el triple, el sistema deberá rechazar el guardado. | `AC-010` |
| `REQ-CFG-011` | No deseado | Si las horas reconocidas por feriado son menores que `1` o mayores que `12`, el sistema deberá rechazar el guardado. | `AC-011` |
| `REQ-CFG-012` | Ubicuo | El sistema deberá aceptar valores decimales en factores, horas de feriado y horas de almuerzo. | `AC-012` |
| `REQ-CFG-013` | Estado | Mientras la hora de salida sea menor o igual que la hora de entrada en un día laborable, el sistema deberá interpretar la salida como correspondiente al día siguiente. | `AC-013` |
| `REQ-CFG-014` | No deseado | Si la duración neta de una jornada laborable, después de descontar el almuerzo, es menor o igual que cero o mayor que 24 horas, el sistema deberá rechazar el guardado. | `AC-014` |
| `REQ-CFG-015` | Estado | Mientras un día esté marcado como no laborable, el sistema deberá conservarlo sin horas efectivas de trabajo ni almuerzo. | `AC-015` |
| `REQ-CFG-016` | Evento | Cuando se abra o reinicie la digitación individual de horas, el sistema deberá precargar el horario vigente correspondiente al día real de cada fecha del periodo. | `AC-016` |
| `REQ-CFG-017` | Evento | Cuando se abra, cambie de periodo o reinicie la digitación masiva, el sistema deberá precargar el horario vigente correspondiente al día real de cada fecha. | `AC-017` |
| `REQ-CFG-018` | Evento | Cuando un usuario modifique un horario precargado durante la digitación, el sistema deberá aplicar el cambio únicamente al registro en edición, sin modificar la configuración vigente. | `AC-018` |
| `REQ-CFG-019` | Evento | Cuando se calcule una planilla semanal, el sistema deberá utilizar los factores de horas extras, dobles y triples de la versión fijada para el cálculo. | `AC-019` |
| `REQ-CFG-020` | Evento | Cuando se calcule una planilla quincenal, el sistema deberá utilizar los factores de horas extras, dobles y triples de la versión fijada para el cálculo. | `AC-020` |
| `REQ-CFG-021` | Evento | Cuando se calcule una planilla CCSS, el sistema deberá utilizar los factores de horas extras, dobles y triples de la versión fijada para el cálculo. | `AC-021` |
| `REQ-CFG-022` | Evento | Cuando el script alternativo genere una planilla CCSS, el sistema deberá utilizar los factores de la configuración vigente en lugar de constantes locales. | `AC-022` |
| `REQ-CFG-023` | Evento | Cuando corresponda reconocer un feriado obligatorio, el sistema deberá utilizar las horas de feriado de la versión fijada para el cálculo. | `AC-023` |
| `REQ-CFG-024` | Ubicuo | El sistema deberá conservar sin cambios las reglas de ocho horas correspondientes a jornada ordinaria, enfermedad pagada y conversión de salario diario. | `AC-024` |
| `REQ-CFG-025` | Evento | Cuando se inicie un cálculo salarial, el sistema deberá fijar una única versión de configuración y utilizarla hasta finalizar el proceso. | `AC-025` |
| `REQ-CFG-026` | Evento | Cuando se guarde un registro en `LibroSalarios`, el sistema deberá asociarlo con la versión utilizada para calcularlo. | `AC-026` |
| `REQ-CFG-027` | Evento | Cuando se guarde un registro en `LibroSalariosCCSS`, el sistema deberá asociarlo con la versión utilizada para calcularlo. | `AC-027` |
| `REQ-CFG-028` | No deseado | Si no existe una versión vigente y válida, el sistema deberá bloquear el cálculo de planilla e informar que falta la configuración del sistema. | `AC-028` |
| `REQ-CFG-029` | Evento | Cuando se aplique la migración inicial, el sistema deberá crear una versión vigente con factores `1.50`, `2.00`, `3.00`, ocho horas de feriado y el horario actualmente predefinido. | `AC-029` |
| `REQ-CFG-030` | Ubicuo | El sistema no deberá recalcular ni modificar los montos de planillas guardadas antes de introducir la configuración versionada. | `AC-030` |

## Reglas de negocio

- Factores permitidos: `0.01` a `10.00`.
- Orden: extra menor o igual que doble; doble menor o igual que triple.
- Horas de feriado: `1` a `12`, con decimales.
- Almuerzo: horas decimales.
- Salida menor o igual que entrada: salida del día siguiente.
- Duración neta válida: mayor que cero y no mayor que 24 horas.
- Una versión nueva se activa inmediatamente y no puede editarse.
- Cualquier usuario con sesión válida puede configurar, temporalmente sin
  restricción por perfil.
- El historial es solo de consulta.

## Alcance incluido

- Pantalla, menú, servicio central, modelos y migración.
- Planillas semanal, quincenal y CCSS.
- Script alternativo de CCSS.
- Digitación individual y masiva.
- Trazabilidad de versión en libros salariales.

## Alcance excluido

- Otras correcciones de fórmulas salariales.
- Reglas de asistencia y deducciones.
- Recalcular planillas históricas.
- Eliminar `unidad_pago`.
- Modificar migraciones históricas.
- Restaurar versiones.

## Seguridad y privacidad

- Todas las operaciones requieren sesión válida.
- No se guardarán secretos ni datos personales en la configuración.
- La restricción por perfil se difiere; cualquier perfil autenticado puede
  configurar durante esta etapa.

## Preguntas abiertas

No quedan preguntas abiertas.
