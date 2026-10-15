# Aceptación: 004 Singleton Prisma

## Metadatos

- Estado: Aceptado
- Especificación: `specification.md`
- Diseño: `design.md`
- Tareas: `tasks.md`
- Fecha: 2026-10-15

## Condiciones acordadas

- Las validaciones automáticas no consultarán la base de datos.
- No se leerán secretos ni `.env`.
- La compilación se validará con `pnpm exec tsc --noEmit`.
- `pnpm build` queda excluido por el bloqueo preexistente.
- `MEMORY.md` se preservará como cambio previo independiente.
- **P3=a:** el usuario realizará el recorrido manual de salarios mensuales,
  asistencia y asistencia por horas.

## Criterios de aceptación

### AC-001: Reutilización durante desarrollo

- Requisitos: `REQ-PRI-001`
- Prioridad: Obligatorio
- Estado: Aprobado

#### Escenario

```gherkin
Dado que el módulo compartido de Prisma ya fue evaluado en desarrollo
Cuando Next.js vuelve a evaluar el módulo
Entonces debe reutilizarse la instancia almacenada en globalThis
Y no debe construirse otra instancia para ese contexto
```

#### Evidencia

- Método de validación: revisión estática.
- Comando o procedimiento: verificar el operador de reutilización y la
  asignación global condicionada por `NODE_ENV`.
- Resultado obtenido: PASS: reutilización con globalThis y asignación condicionada fuera de producción.
- Evidencia adjunta: Revisión de src/app/lib/prisma.ts.
- Fecha: 2026-10-15.

### AC-002: Instancia por contexto de producción

- Requisitos: `REQ-PRI-002`
- Prioridad: Obligatorio
- Estado: Aprobado

#### Escenario

```gherkin
Dado un proceso de servidor en producción
Cuando se evalúa por primera vez el módulo compartido
Entonces se crea una instancia de Prisma
Y los consumidores posteriores del módulo reciben la misma exportación
Y la instancia no se registra en globalThis
```

#### Evidencia

- Método de validación: revisión estática.
- Comando o procedimiento: verificar que la asignación global solo ocurra
  cuando `NODE_ENV !== "production"`.
- Resultado obtenido: PASS: producción no registra la instancia en globalThis; comparte la exportación por caché de módulo.
- Evidencia adjunta: Revisión de src/app/lib/prisma.ts.
- Fecha: 2026-10-15.

### AC-003: Una sola construcción en `src/`

- Requisitos: `REQ-PRI-003`
- Prioridad: Obligatorio
- Estado: Aprobado

#### Escenario

```gherkin
Dado el código de aplicación implementado
Cuando se buscan construcciones de PrismaClient bajo src
Entonces debe existir exactamente una coincidencia
Y debe ubicarse en src/app/lib/prisma.ts
```

#### Evidencia

- Método de validación: búsqueda estática.
- Comando o procedimiento: grep de `new PrismaClient` en `src/`.
- Resultado obtenido: PASS: una coincidencia de new PrismaClient bajo src/, ubicada en src/app/lib/prisma.ts.
- Evidencia adjunta: Salida de grep registrada en la sesión.
- Fecha: 2026-10-15.

### AC-004: Reportes usan el singleton

- Requisitos: `REQ-PRI-004`
- Prioridad: Obligatorio
- Estado: Aprobado

#### Escenario

```gherkin
Dados los tres módulos de reportes incluidos
Cuando se revisan sus dependencias de Prisma
Entonces los tres importan el cliente desde @/app/lib/prisma
Y ninguno construye un PrismaClient local
```

#### Evidencia

- Método de validación: búsqueda estática y revisión de imports.
- Comando o procedimiento: inspeccionar los tres encabezados y la búsqueda de
  construcciones.
- Resultado obtenido: PASS: los tres reportes importan @/app/lib/prisma y no construyen clientes locales.
- Evidencia adjunta: Diff de los tres módulos de reportes.
- Fecha: 2026-10-15.

### AC-005: El singleton permanece conectado entre solicitudes

- Requisitos: `REQ-PRI-005`
- Prioridad: Obligatorio
- Estado: Aprobado

#### Escenario

```gherkin
Dado que getAsistencia utiliza el cliente compartido
Cuando finaliza la consulta
Entonces la función no debe ejecutar prisma.$disconnect()
Y el cliente debe permanecer disponible para consumidores posteriores
```

#### Evidencia

- Método de validación: búsqueda estática.
- Comando o procedimiento: grep de `$disconnect(` bajo `src/`.
- Resultado obtenido: PASS: cero coincidencias de $disconnect( bajo src/.
- Evidencia adjunta: Salida de grep registrada en la sesión.
- Fecha: 2026-10-15.

### AC-006: Contratos y consultas preservados

- Requisitos: `REQ-PRI-006`
- Prioridad: Obligatorio
- Estado: Aprobado

#### Escenario

```gherkin
Dados los tres módulos de reportes antes de la implementación
Cuando se compara el cambio final
Entonces solo deben cambiar imports e inicialización de Prisma
Y las firmas, consultas, tipos, respuestas y manejo de errores deben permanecer iguales
```

#### Evidencia

- Método de validación: revisión de diff y recorrido en navegador aprobado en
  P3.
- Comando o procedimiento: inspeccionar el diff y abrir salarios mensuales,
  asistencia y asistencia por horas con la sesión iniciada por el usuario.
- Resultado obtenido: PASS: las tres rutas completaron sus consultas y
  renderizaron tablas sin errores de carga, consola o runtime; no se registró
  ni reprodujo el contenido sensible mostrado.
- Evidencia adjunta: Diff revisado y validación mediante navegador del entorno
  local.
- Fecha: 2026-10-15.

### AC-007: Sin cliente alternativo ante fallo

- Requisitos: `REQ-PRI-007`
- Prioridad: Obligatorio
- Estado: Aprobado

#### Escenario

```gherkin
Dado que Prisma falla durante su construcción
Cuando se evalúa el módulo compartido
Entonces el error debe propagarse
Y no debe existir catch ni creación de un cliente alternativo
```

#### Evidencia

- Método de validación: revisión estática.
- Comando o procedimiento: inspeccionar la inicialización del singleton.
- Resultado obtenido: PASS: la construcción no contiene catch ni cliente alternativo.
- Evidencia adjunta: Revisión de src/app/lib/prisma.ts.
- Fecha: 2026-10-15.

### AC-008: Prisma permanece en servidor

- Requisitos: `REQ-PRI-N001`
- Prioridad: Obligatorio
- Estado: Aprobado

#### Escenario

```gherkin
Dado el grafo de módulos de la aplicación
Cuando se revisan los archivos marcados con "use client"
Entonces ninguno debe importar el singleton ni construir PrismaClient
```

#### Evidencia

- Método de validación: búsqueda estática combinada.
- Comando o procedimiento: identificar archivos `"use client"` y comprobar
  imports/construcciones de Prisma.
- Resultado obtenido: PASS: cero archivos use client importan el singleton o construyen PrismaClient.
- Evidencia adjunta: Salida del script de búsqueda registrada en la sesión.
- Fecha: 2026-10-15.

### AC-009: TypeScript sin errores

- Requisitos: `REQ-PRI-N002`
- Prioridad: Obligatorio
- Estado: Aprobado

#### Escenario

```gherkin
Dado el singleton y los consumidores consolidados
Cuando se ejecuta pnpm exec tsc --noEmit
Entonces el comando debe finalizar con cero errores
```

#### Evidencia

- Método de validación: compilación TypeScript.
- Comando o procedimiento: `pnpm exec tsc --noEmit`.
- Resultado obtenido: PASS: pnpm exec tsc --noEmit finalizó con código 0 y cero errores.
- Evidencia adjunta: Salida del comando registrada en la sesión.
- Fecha: 2026-10-15.

### AC-010: Sin logging sensible agregado

- Requisitos: `REQ-PRI-N003`
- Prioridad: Obligatorio
- Estado: Aprobado

#### Escenario

```gherkin
Dado el módulo singleton final
Cuando se inspecciona la construcción de PrismaClient
Entonces no debe existir una opción explícita de logging
Y el cambio no debe registrar cadenas de conexión, credenciales ni consultas completas
```

#### Evidencia

- Método de validación: revisión estática y diff.
- Comando o procedimiento: buscar `log:` y referencias nuevas a secretos en
  los archivos modificados.
- Resultado obtenido: PASS: el singleton no contiene opción log ni se agregaron registros de secretos o consultas.
- Evidencia adjunta: Grep sin coincidencias y revisión de diff.
- Fecha: 2026-10-15.

## Validaciones transversales previstas

1. `pnpm exec tsc --noEmit`.
2. `git diff --check`.
3. Búsqueda de `new PrismaClient`.
4. Búsqueda de `$disconnect(`.
5. Búsqueda combinada de `"use client"` con Prisma.
6. Revisión de `git diff` limitada a imports e inicialización.
7. Recorrido manual por el usuario de los tres reportes (P3=a).

## Resumen

| Requisito | Diseño | Tarea | Criterio | Resultado | Evidencia |
|---|---|---|---|---|---|
| `REQ-PRI-001` | `DES-001` | `TASK-001` | `AC-001` | Aprobado | Revisión estática |
| `REQ-PRI-002` | `DES-001` | `TASK-001` | `AC-002` | Aprobado | Revisión estática |
| `REQ-PRI-003` | `DES-001`, `DES-002` | `TASK-001`–`004` | `AC-003` | Aprobado | Una construcción verificada |
| `REQ-PRI-004` | `DES-002` | `TASK-002`–`004` | `AC-004` | Aprobado | Imports y diff verificados |
| `REQ-PRI-005` | `DES-003` | `TASK-003` | `AC-005` | Aprobado | Cero desconexiones |
| `REQ-PRI-006` | `DES-002`, `DES-006` | `TASK-002`–`005` | `AC-006` | Aprobado | Diff y recorrido en navegador |
| `REQ-PRI-007` | `DES-001` | `TASK-001`, `TASK-005` | `AC-007` | Aprobado | Sin fallback |
| `REQ-PRI-N001` | `DES-005` | `TASK-005` | `AC-008` | Aprobado | Cero usos en `use client` |
| `REQ-PRI-N002` | `DES-006` | `TASK-005` | `AC-009` | Aprobado | `tsc` = 0 errores |
| `REQ-PRI-N003` | `DES-004`, `DES-006` | `TASK-001`, `TASK-002`, `TASK-005` | `AC-010` | Aprobado | Sin logging explícito agregado |

## Desviaciones y riesgos pendientes

- `pnpm build` no se ejecutará por el bloqueo preexistente.
- No existe suite automatizada.
- La validación estática no simula HMR entre procesos.
- No se consultará la base de datos durante las pruebas automáticas.
- P3 preveía que el usuario ejecutaría el recorrido; posteriormente el usuario
  autorizó al agente a proceder, inició la sesión y el agente verificó las tres
  rutas sin registrar ni reproducir datos sensibles.

## Decisión final

- Resultado: Aceptado
- Aprobado por: Usuario
- Fecha: 2026-10-15
- Observaciones: Los diez criterios fueron aprobados con evidencia estática,
  TypeScript y recorrido de las tres rutas en navegador.

## Preguntas resueltas

- **P3.** Recorrido manual de las tres pantallas: **Sí, lo ejecuta el usuario**.

No hay preguntas abiertas para esta etapa.

## Aprobación del plan

- Aprobado por: Usuario
- Fecha: 2026-10-15
- Observaciones: P3=a.
