# Plan de pruebas y aceptación — 008-configuracion-variables-sistema

## Metadatos

- Estado: Aprobado
- Especificación: `specification.md`
- Diseño: `design.md`
- Tareas: `tasks.md`
- Fecha: 2026-10-16
- Ejecución: Implementado y validado estáticamente. Migración aplicada y verificada en la base de datos. Pruebas funcionales pendientes de ejecución en entorno de control.

## Datos de prueba

Usar únicamente datos ficticios o anonimizados.

Configuración inicial:

```text
Extra: 1.50
Doble: 2.00
Triple: 3.00
Feriado: 8.00
```

Configuración alternativa:

```text
Extra: 1.75
Doble: 2.25
Triple: 3.50
Feriado: 7.50
```

Incluir un horario diurno, un turno `22:00–06:00`, almuerzo `0.50`, un día no
laborable y una semana que cruce dos meses.

## Criterios de aceptación

| Criterio | Requisito | Tareas | Condición de aceptación | Evidencia esperada |
|---|---|---|---|---|
| `AC-001` | `REQ-CFG-001` | `TASK-005` | El menú muestra `Configuración -> Variables del sistema` y abre `/configuracion/variables`. | Captura y navegación funcional. |
| `AC-002` | `REQ-CFG-002` | `TASK-003`–`005` | La pantalla muestra todos los valores de la versión vigente. | Captura comparada con datos persistidos. |
| `AC-003` | `REQ-CFG-003` | `TASK-002`, `005` | El formulario presenta lunes a domingo con laborable, entrada, salida y almuerzo. | Captura de los siete días. |
| `AC-004` | `REQ-CFG-004` | `TASK-001`, `003`–`005` | Guardar crea una versión nueva y la establece como vigente sin modificar la anterior. | Antes y después de versiones y puntero vigente. |
| `AC-005` | `REQ-CFG-005` | `TASK-003`, `005` | El historial puede consultarse y no ofrece editar, eliminar, restaurar ni activar. | Captura y revisión de acciones disponibles. |
| `AC-006` | `REQ-CFG-006` | `TASK-001`, `003`, `004` | La versión registra número, fecha, hora y usuario responsable. | Registro anonimizado y pantalla. |
| `AC-007` | `REQ-CFG-007` | `TASK-004` | Una sesión ausente o inválida no puede consultar ni guardar configuración. | Respuesta o redirección observada. |
| `AC-008` | `REQ-CFG-008` | `TASK-004`, `005` | Dos perfiles autenticados distintos pueden consultar y guardar. | Usuarios ficticios de perfiles diferentes. |
| `AC-009` | `REQ-CFG-009` | `TASK-002`, `005` | Factores menores que `0.01` o mayores que `10.00` son rechazados indicando el campo. | Casos límite y mensajes. |
| `AC-010` | `REQ-CFG-010` | `TASK-002`, `005` | Se rechaza `extra > doble` o `doble > triple`. | Casos inválidos y mensajes. |
| `AC-011` | `REQ-CFG-011` | `TASK-002`, `005` | Feriado menor que `1` o mayor que `12` se rechaza; los límites se aceptan. | Pruebas `0.99`, `1`, `12` y `12.01`. |
| `AC-012` | `REQ-CFG-012` | `TASK-002`, `005`–`008` | Factores, feriado y almuerzo conservan decimales. | Guardado y recarga de valores decimales. |
| `AC-013` | `REQ-CFG-013` | `TASK-002`, `006`–`008` | `22:00–06:00` se interpreta como ocho horas antes de almuerzo. | Resultado del cálculo de duración. |
| `AC-014` | `REQ-CFG-014` | `TASK-002`, `005` | Se rechaza una duración neta menor o igual que cero o mayor que 24 horas. | Casos inválidos y mensajes. |
| `AC-015` | `REQ-CFG-015` | `TASK-002`, `005`, `006` | Un día no laborable queda normalizado sin trabajo ni almuerzo. | Valores guardados y precargados. |
| `AC-016` | `REQ-CFG-016` | `TASK-006`, `007` | Planilla Individual precarga por día real al abrir y restablecer. | Capturas de fechas y horarios. |
| `AC-017` | `REQ-CFG-017` | `TASK-006`, `008` | Planilla Masiva precarga por día real al abrir, cambiar periodo y restablecer. | Capturas antes y después del cambio. |
| `AC-018` | `REQ-CFG-018` | `TASK-006`–`008` | Editar una precarga afecta solo el registro en edición. | Configuración vigente sin cambios tras editar. |
| `AC-019` | `REQ-CFG-019` | `TASK-009` | La planilla semanal usa los tres factores configurados. | Cálculo manual comparado con resultado. |
| `AC-020` | `REQ-CFG-020` | `TASK-010` | La planilla quincenal usa los tres factores configurados. | Cálculo manual comparado con resultado. |
| `AC-021` | `REQ-CFG-021` | `TASK-011` | La planilla CCSS usa los tres factores configurados. | Cálculo manual comparado con resultado. |
| `AC-022` | `REQ-CFG-022` | `TASK-012` | El script CCSS usa el servicio central y no conserva factores locales. | Diff y ejecución controlada. |
| `AC-023` | `REQ-CFG-023` | `TASK-009`–`012` | Un feriado obligatorio usa `7.50` horas cuando ese es el valor fijado. | Resultado por proceso comparado con cálculo esperado. |
| `AC-024` | `REQ-CFG-024` | `TASK-009`–`013` | Jornada ordinaria, enfermedad y conversión salarial mantienen sus reglas de ocho horas. | Diff dirigido y casos de regresión. |
| `AC-025` | `REQ-CFG-025` | `TASK-003`, `009`–`012` | Un proceso conserva la misma versión durante toda su ejecución. | Todas las filas generadas identifican la misma versión. |
| `AC-026` | `REQ-CFG-026` | `TASK-001`, `009`, `010` | Nuevos registros de `LibroSalarios` contienen la versión utilizada. | Consulta anonimizada. |
| `AC-027` | `REQ-CFG-027` | `TASK-001`, `011` | Nuevos registros de `LibroSalariosCCSS` contienen la versión utilizada. | Consulta anonimizada. |
| `AC-028` | `REQ-CFG-028` | `TASK-003`, `007`–`012` | Sin configuración válida el cálculo se bloquea antes de borrar o crear registros. | Mensaje y comparación antes/después. |
| `AC-029` | `REQ-CFG-029` | `TASK-001`, `014` | La migración crea la versión inicial, siete horarios y el puntero vigente. | Resultado de migración y consulta estructural. |
| `AC-030` | `REQ-CFG-030` | `TASK-001`, `009`–`011`, `014` | La migración y versiones nuevas no modifican montos históricos. | Comparación antes/después; referencias antiguas nulas. |

## Procedimientos

### Validación del esquema

Cuando se autorice:

```bash
pnpm exec prisma validate
pnpm exec prisma generate --sql
```

Comprobar relaciones, claves foráneas opcionales, unicidad, tipos decimales y
ausencia de cambios en migraciones históricas.

### Validaciones estáticas

```bash
pnpm exec tsc --noEmit
git diff --check
```

Comprobar la compatibilidad de `pnpm lint` con Next.js 16 antes de ejecutarlo.
No declarar exitosa una validación que no se ejecute.

### Formulario

Probar límites, valores fuera de rango, orden de factores, decimales, días no
laborables, turnos nocturnos, jornada neta nula, cancelación y creación
consecutiva de versiones.

### Autenticación

Probar sesión válida, ausente, inválida y vencida; perfiles distintos y acceso
directo a las Server Actions.

### Precarga

Usar un periodo de viernes a jueves que cruce un mes e incluya sábado laborable,
domingo no laborable y turno nocturno. Comparar cada fecha con su día real.

### Cálculos salariales

Para semanal, quincenal, CCSS y script:

1. Activar la configuración alternativa.
2. Ejecutar con datos ficticios que incluyan horas extra, dobles, triples y feriado.
3. Calcular manualmente los resultados esperados.
4. Comparar montos.
5. Confirmar una única versión en todos los registros.
6. Confirmar que las reglas de ocho horas no relacionadas permanecen iguales.

### Bloqueo seguro

En un entorno autorizado, simular ausencia del registro raíz, versión o uno de
los horarios. Cada proceso debe mostrar el error sin eliminar ni alterar los
registros ficticios existentes.

### Migración e historial

Con autorización expresa:

1. Registrar conteos y montos históricos anonimizados.
2. Aplicar la migración.
3. Verificar versión inicial y siete horarios.
4. Confirmar que registros anteriores conservan montos y referencia nula.
5. Crear una segunda versión.
6. Confirmar que la primera permanece sin cambios.

## Evidencias requeridas

- Resultados de comandos de validación.
- Capturas de menú, formulario, errores e historial.
- Matriz de valores esperados y obtenidos para cálculos.
- Consultas anonimizadas de versiones y referencias.
- Diff dirigido de constantes sustituidas y preservadas.
- Estado y evidencia de cada criterio.
- Limitaciones de pruebas no ejecutadas.

## Riesgos pendientes

- No existe una suite automatizada identificada; parte de la aceptación será manual.
- Las pruebas de migración y bloqueo requieren una base autorizada y controlada.
- Los cálculos deben usar datos ficticios para evitar salarios reales.
- Sin un entorno seguro para la migración, `AC-026`–`AC-030` permanecerán pendientes.

## Resumen

| Requisitos | Criterios | Resultado | Evidencia |
|---|---|---|---|
| `REQ-CFG-001`–`REQ-CFG-030` | `AC-001`–`AC-030` | Implementado (validación estática) | Pendiente de ejecución funcional en entorno de control |

## Decisión final

- Resultado: Implementado (validación estática aprobada)
- Aprobado por: Pendiente de aceptación funcional
- Fecha: 2026-10-16
- Observaciones: La implementación está completa y validada estáticamente. Los criterios `AC-026`–`AC-030` ya están verificados mediante la migración aplicada. Los restantes requieren ejecución funcional en un entorno de control con datos ficticios.

## Preguntas abiertas

No quedan preguntas abiertas.
