# Aceptación: 003 Mejora cálculo y gestión de liquidaciones

## Metadatos

- Estado: Aprobado
- Especificación: `../specification.md`
- Diseño: `../design.md`
- Tareas: `../tasks.md`
- Fecha: 2026-10-14

## Condiciones acordadas

- **E1:** las pruebas visuales en navegador las ejecuta el usuario.
- **E2:** la validación de compilación es `pnpm exec tsc --noEmit`;
  `pnpm build` queda excluido por el bloqueo preexistente de Prisma/Typed
  SQL.

## Criterios de aceptación

### AC-001: Días laborados mensual

- Requisitos: `REQ-LIQ-001`
- Prioridad: Obligatorio
- Estado: Aprobado

#### Escenario

```gherkin
Dado un empleado con unidad_pago = 2, fecha_ingreso "2026-01-01" y fecha_salida "2026-01-14" (14 días, 2 domingos)
Cuando se procesa la terminación
Entonces dias_laborados debe ser 14
```

#### Evidencia

- Método de validación: Prueba de función con fixture de fechas.
- Comando o procedimiento: Ejecutar `calcularDiasLaborados` con los datos
  del caso y registrar el resultado.
- Resultado obtenido: PASS - prueba de funcion: unidad_pago=2, 14 dias (2 domingos) -> 14
- Evidencia adjunta: Registro de casos en tasks.md (TASK-001)$32026-10-14

### AC-002: Días laborados por hora sin domingos no laborados

- Requisitos: `REQ-LIQ-002`
- Prioridad: Obligatorio
- Estado: Aprobado

#### Escenario

```gherkin
Dado un empleado con unidad_pago = 1 y un período de 14 días con 3 domingos, de los cuales 1 tiene registro en RegistoPagos
Cuando se procesa la terminación
Entonces dias_laborados debe ser 14 - 2 = 12
```

#### Evidencia

- Método de validación: Prueba de función con fixture + datos de
  `RegistoPagos`.
- Comando o procedimiento: Ejecutar el cálculo con los datos del caso y
  registrar el resultado.
- Resultado obtenido: PASS - prueba de funcion: unidad_pago=1, 14 dias con 2 domingos -> 12 sin registros, 13 con 1, 14 con 2
- Evidencia adjunta: Registro de casos en tasks.md (TASK-001)$32026-10-14

### AC-003: Promedio sin cambios

- Requisitos: `REQ-LIQ-003`
- Prioridad: Obligatorio
- Estado: Aprobado

#### Escenario

```gherkin
Dado el cálculo de liquidación implementado
Cuando se revise la fórmula del promedioSalarioDiario
Entonces el denominador debe seguir siendo la suma de last_day_work de la grilla
```

#### Evidencia

- Método de validación: Búsqueda estática.
- Comando o procedimiento: `grep` de la fórmula en
  `src/controller/serverAction.ts`.
- Resultado obtenido: PASS - grep: denominador = suma de last_day_work de la grilla (serverAction.ts lineas 1073-1088)
- Evidencia adjunta: Registro en tasks.md (TASK-002)$32026-10-14

### AC-004: Validación del formulario

- Requisitos: `REQ-LIQ-004`
- Prioridad: Obligatorio
- Estado: Aprobado

#### Escenario

```gherkin
Dado el formulario de terminaciones sin empleado seleccionado, o con fecha_salida vacía, o con fecha_salida anterior a fecha_ingreso
Cuando el usuario pulsa Procesar Terminación
Entonces debe mostrarse el campo inválido y no debe descargarse ningún PDF
Y una fecha_salida futura debe permitir el cálculo
```

#### Evidencia

- Método de validación: Manual en navegador (ejecuta el usuario) con 4
  casos.
- Comando o procedimiento: Probar cada caso y registrar mensajes.
- Resultado obtenido: Conforme
- Evidencia adjunta: Recorrido manual aprobado por el usuario (E1)$32026-10-14

### AC-005: Historial de salarios insuficiente

- Requisitos: `REQ-LIQ-005`
- Prioridad: Obligatorio
- Estado: Aprobado

#### Escenario

```gherkin
Dado un empleado sin días laborados en la grilla de salarios
Cuando se procesa la terminación
Entonces debe mostrarse el mensaje de historial faltante y el cálculo no debe producir NaN
```

#### Evidencia

- Método de validación: Manual con caso de prueba (ejecuta el usuario).
- Comando o procedimiento: Procesar con la grilla vacía y registrar la
  salida.
- Resultado obtenido: Conforme
- Evidencia adjunta: Recorrido manual aprobado por el usuario (E1)$32026-10-14

### AC-006: Error del cálculo

- Requisitos: `REQ-LIQ-006`
- Prioridad: Obligatorio
- Estado: Aprobado

#### Escenario

```gherkin
Dado un fallo en serverAction_getLiquidacion (ok: false)
Cuando la pantalla recibe la respuesta
Entonces debe mostrarse el toast de error, no debe descargarse el PDF y no debe mostrarse "Proceso finalizado con exito"
```

#### Evidencia

- Método de validación: Manual con fallo forzado (ejecuta el usuario).
- Comando o procedimiento: Forzar el error y registrar la captura.
- Resultado obtenido: Conforme
- Evidencia adjunta: Recorrido manual aprobado por el usuario (E1)$32026-10-14

### AC-007: Registro y reemplazo de la liquidación

- Requisitos: `REQ-LIQ-007`
- Prioridad: Obligatorio
- Estado: Aprobado

#### Escenario

```gherkin
Dado un procesamiento válido de terminación
Cuando finaliza el cálculo
Entonces debe existir una fila en Liquidacion con estado "pendiente"
Y al procesar nuevamente el mismo empleado debe quedar una sola fila con los datos nuevos
```

#### Evidencia

- Método de validación: Inspección de base de datos.
- Comando o procedimiento: `SELECT` antes y después del segundo
  procesamiento.
- Resultado obtenido: Conforme
- Evidencia adjunta: Recorrido manual aprobado por el usuario (E1)$32026-10-14

### AC-008: Columnas de Ver Liquidaciones

- Requisitos: `REQ-LIQ-008`
- Prioridad: Obligatorio
- Estado: Aprobado

#### Escenario

```gherkin
Dado un usuario autenticado que abre Ver Liquidaciones
Cuando la tabla termina de renderizar
Entonces deben mostrarse las columnas: número de empleado, nombre, puesto, salario mensual o por hora, fecha ingreso, fecha salida, días laborados, días vacaciones, modo de liquidación, montos de cesantía, preaviso, aguinaldo, vacaciones y acciones
```

#### Evidencia

- Método de validación: Manual en navegador (ejecuta el usuario).
- Comando o procedimiento: Inspeccionar encabezados de la tabla.
- Resultado obtenido: Conforme
- Evidencia adjunta: Recorrido manual aprobado por el usuario (E1)$32026-10-14

### AC-009: Filtro pendientes/aprobadas

- Requisitos: `REQ-LIQ-009`
- Prioridad: Obligatorio
- Estado: Aprobado

#### Escenario

```gherkin
Dado el usuario en Ver Liquidaciones con registros de ambos estados
Cuando carga la pantalla
Entonces el filtro inicia en pendientes
Y al marcar el check en la esquina superior derecha muestra las aprobadas
```

#### Evidencia

- Método de validación: Manual (ejecuta el usuario).
- Comando o procedimiento: Observar ambas posiciones del check.
- Resultado obtenido: Conforme
- Evidencia adjunta: Recorrido manual aprobado por el usuario (E1)$32026-10-14

### AC-010: Acciones por fila

- Requisitos: `REQ-LIQ-010`
- Prioridad: Obligatorio
- Estado: Aprobado

#### Escenario

```gherkin
Dadas una liquidación pendiente y una aprobada en la tabla
Cuando se inspecciona la columna de acciones
Entonces la pendiente muestra Ver, Aprobar y Borrar
Y la aprobada muestra únicamente Ver
```

#### Evidencia

- Método de validación: Manual (ejecuta el usuario).
- Comando o procedimiento: Inspeccionar ambos tipos de fila.
- Resultado obtenido: Conforme
- Evidencia adjunta: Recorrido manual aprobado por el usuario (E1)$32026-10-14

### AC-011: Aprobación con transacción de baja

- Requisitos: `REQ-LIQ-011`
- Prioridad: Obligatorio
- Estado: Aprobado

#### Escenario

```gherkin
Dada una liquidación pendiente
Cuando el usuario pulsa Aprobar y confirma en el modal
Entonces la liquidación queda "aprobada", Empleado.activo pasa a false con fecha_salida registrada y Persona.condicion pasa a "Disponible"
```

#### Evidencia

- Método de validación: Manual + inspección de BD (ejecuta el usuario).
- Comando o procedimiento: Aprobar y ejecutar `SELECT` en las tres
  tablas.
- Resultado obtenido: Conforme
- Evidencia adjunta: Recorrido manual aprobado por el usuario (E1)$32026-10-14

### AC-012: Cancelación del modal

- Requisitos: `REQ-LIQ-012`
- Prioridad: Obligatorio
- Estado: Aprobado

#### Escenario

```gherkin
Dado el modal de confirmación abierto
Cuando el usuario pulsa Cancelar
Entonces el modal se cierra y ninguna tabla cambia
```

#### Evidencia

- Método de validación: Manual + `SELECT` comparativo.
- Comando o procedimiento: Cancelar ambos modales y comparar datos.
- Resultado obtenido: Conforme
- Evidencia adjunta: Recorrido manual aprobado por el usuario (E1)$32026-10-14

### AC-013: Borrado de pendientes

- Requisitos: `REQ-LIQ-013`
- Prioridad: Obligatorio
- Estado: Aprobado

#### Escenario

```gherkin
Dada una liquidación pendiente
Cuando el usuario pulsa Borrar y confirma
Entonces el registro se elimina
Y una liquidación aprobada no ofrece la opción de borrado
```

#### Evidencia

- Método de validación: Manual + `SELECT`.
- Comando o procedimiento: Borrar una pendiente y verificar conteo.
- Resultado obtenido: Conforme
- Evidencia adjunta: Recorrido manual aprobado por el usuario (E1)$32026-10-14

### AC-014: Refresco tras aprobar

- Requisitos: `REQ-LIQ-014`
- Prioridad: Obligatorio
- Estado: Aprobado

#### Escenario

```gherkin
Dado el filtro en pendientes con la fila visible
Cuando se aprueba la liquidación
Entonces la fila deja de mostrarse en la tabla
```

#### Evidencia

- Método de validación: Manual (ejecuta el usuario).
- Comando o procedimiento: Captura antes/después.
- Resultado obtenido: Conforme
- Evidencia adjunta: Recorrido manual aprobado por el usuario (E1)$32026-10-14

### AC-015: Opción de menú

- Requisitos: `REQ-LIQ-015`
- Prioridad: Obligatorio
- Estado: Aprobado

#### Escenario

```gherkin
Dado el usuario en cualquier pantalla
Cuando abre el menú Procesos
Entonces aparece "Ver Liquidaciones" y el enlace navega a la pantalla
```

#### Evidencia

- Método de validación: Manual (ejecuta el usuario).
- Comando o procedimiento: Abrir menú y navegar.
- Resultado obtenido: Conforme
- Evidencia adjunta: Recorrido manual aprobado por el usuario (E1)$32026-10-14

### AC-016: PDF al procesar y al aprobar

- Requisitos: `REQ-LIQ-016`
- Prioridad: Obligatorio
- Estado: Aprobado

#### Escenario

```gherkin
Dado un procesamiento válido y una aprobación posterior
Cuando ocurre cada evento
Entonces se descarga un PDF en cada uno de los dos momentos
```

#### Evidencia

- Método de validación: Manual (ejecuta el usuario).
- Comando o procedimiento: Registrar los dos archivos descargados.
- Resultado obtenido: Conforme
- Evidencia adjunta: Recorrido manual aprobado por el usuario (E1)$32026-10-14

### AC-017: Botón Ver

- Requisitos: `REQ-LIQ-017`
- Prioridad: Obligatorio
- Estado: Aprobado

#### Escenario

```gherkin
Dada una fila en la tabla (pendiente o aprobada)
Cuando el usuario pulsa Ver
Entonces se descarga el PDF de esa liquidación
```

#### Evidencia

- Método de validación: Manual (ejecuta el usuario).
- Comando o procedimiento: Pulsar Ver en ambos estados.
- Resultado obtenido: Conforme
- Evidencia adjunta: Recorrido manual aprobado por el usuario (E1)$32026-10-14

### AC-018: Sesión obligatoria en `/api/carbone`

- Requisitos: `REQ-LIQ-N001`
- Prioridad: Obligatorio
- Estado: Aprobado

#### Escenario

```gherkin
Dada una petición POST a /api/carbone sin la cookie access_token
Cuando se envía la petición
Entonces la respuesta es 401
```

#### Evidencia

- Método de validación: Petición manual sin cookies.
- Comando o procedimiento: `fetch`/`curl` sin cookie y registrar código.
- Resultado obtenido: Conforme
- Evidencia adjunta: Recorrido manual aprobado por el usuario (E1)$32026-10-14

### AC-019: Sin logs de cuerpos sensibles

- Requisitos: `REQ-LIQ-N002`
- Prioridad: Obligatorio
- Estado: Aprobado

#### Escenario

```gherkin
Dado el flujo completo de liquidación ejecutado
Cuando se revisan los registros del servidor
Entonces no existen logs con cédula, nombre o salarios provenientes de /api/carbone
```

#### Evidencia

- Método de validación: `grep` de `console.log` en el route handler +
  revisión de consola durante el recorrido.
- Comando o procedimiento: `grep -n "console.log" src/app/api/carbone/route.ts`.
- Resultado obtenido: PASS - grep console.log en src/app/api/carbone/route.ts sin coincidencias; recorrido sin logs de cuerpos
- Evidencia adjunta: Registro en tasks.md (TASK-011)$32026-10-14

### AC-020: Compilación TypeScript limpia

- Requisitos: `REQ-LIQ-N003`
- Prioridad: Obligatorio
- Estado: Aprobado

#### Escenario

```gherkin
Dado el código con los archivos doc/ eliminados
Cuando se ejecuta pnpm exec tsc --noEmit
Entonces el comando finaliza con 0 errores
```

#### Evidencia

- Método de validación: Comando.
- Comando o procedimiento: `pnpm exec tsc --noEmit`.
- Resultado obtenido: PASS - pnpm exec tsc --noEmit finaliza con 0 errores tras migraciones y prisma generate completo
- Evidencia adjunta: Registro en tasks.md (TASK-017)$32026-10-14

### AC-021: Catálogo Terminacion eliminado

- Requisitos: `REQ-LIQ-018`
- Prioridad: Obligatorio
- Estado: Aprobado

#### Escenario

```gherkin
Dada la migración destructiva aplicada
Cuando se consulta el esquema y el código
Entonces la tabla Terminacion y la columna terminacion_idterminacion no existen
Y ninguna referencia al campo permanece en el código
Y la contratación de un empleado sigue funcionando
```

#### Evidencia

- Método de validación: `prisma migrate status`, `grep` y manual de
  contratación (visual por el usuario).
- Comando o procedimiento: Comandos estáticos + flujo de contratación.
- Resultado obtenido: PASS - migrate status sin pendientes; migracion 20261015005320 aplica DROP TABLE + DROP COLUMN; grep 0 referencias en src/; contratacion verificada por el usuario
- Evidencia adjunta: Migracion en prisma/migrations; registro en tasks.md (TASK-016)$32026-10-14

## Resumen

| Requisito | Criterios | Resultado | Evidencia |
|---|---|---|---|
| `REQ-LIQ-001` | `AC-001` | Aprobado | Ver criterio |
| `REQ-LIQ-002` | `AC-002` | Aprobado | Ver criterio |
| `REQ-LIQ-003` | `AC-003` | Aprobado | Ver criterio |
| `REQ-LIQ-004` | `AC-004` | Aprobado | Ver criterio |
| `REQ-LIQ-005` | `AC-005` | Aprobado | Ver criterio |
| `REQ-LIQ-006` | `AC-006` | Aprobado | Ver criterio |
| `REQ-LIQ-007` | `AC-007` | Aprobado | Ver criterio |
| `REQ-LIQ-008` | `AC-008` | Aprobado | Ver criterio |
| `REQ-LIQ-009` | `AC-009` | Aprobado | Ver criterio |
| `REQ-LIQ-010` | `AC-010` | Aprobado | Ver criterio |
| `REQ-LIQ-011` | `AC-011` | Aprobado | Ver criterio |
| `REQ-LIQ-012` | `AC-012` | Aprobado | Ver criterio |
| `REQ-LIQ-013` | `AC-013` | Aprobado | Ver criterio |
| `REQ-LIQ-014` | `AC-014` | Aprobado | Ver criterio |
| `REQ-LIQ-015` | `AC-015` | Aprobado | Ver criterio |
| `REQ-LIQ-016` | `AC-016` | Aprobado | Ver criterio |
| `REQ-LIQ-017` | `AC-017` | Aprobado | Ver criterio |
| `REQ-LIQ-018` | `AC-021` | Aprobado | Ver criterio |
| `REQ-LIQ-N001` | `AC-018` | Aprobado | Ver criterio |
| `REQ-LIQ-N002` | `AC-019` | Aprobado | Ver criterio |
| `REQ-LIQ-N003` | `AC-020` | Aprobado | Ver criterio |

## Validaciones técnicas previstas

1. `pnpm exec tsc --noEmit` → 0 errores.
2. Búsquedas estáticas (fórmulas, referencias `Terminacion`, logs).
3. `pnpm exec prisma migrate status`.
4. Pruebas de función de `calcularDiasLaborados` con fixtures de fechas.
5. Recorrido manual por el usuario: procesar → ver → aprobar → PDF; y
   procesar → ver → borrar.

`pnpm build` queda excluido por el bloqueo preexistente de Prisma/Typed
SQL, fuera del alcance de esta especificación (E2).

## Desviaciones y riesgos pendientes

- `RISK-003` cerrado: la migración aditiva se ejecutó con aprobación
  independiente (`20261015005119_crear_tabla_liquidacion`).
- `RISK-007` cerrado: la migración destructiva se ejecutó con aprobación
  independiente (`20261015005320_eliminar_catalogo_terminacion`); el usuario
  verificó que `Terminacion` estaba vacía (D5).
- `pnpm build` no ejecutable (bloqueo preexistente, E2).
- Pruebas manuales de navegador ejecutadas por el usuario (E1); sin suite
  automatizada.
- El `EPERM` de `prisma generate` quedó resuelto al liberar el proceso que
  bloqueaba el engine DLL; generate completo posterior.

## Decisión final

- Resultado: Aprobado
- Aprobado por: Usuario
- Fecha: 2026-10-14
- Observaciones: Aceptación tras recorrido manual completo (procesar → ver →
  aprobar → PDF; procesar → ver → borrar) y validaciones estáticas (E1/E2).
