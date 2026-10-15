# 004 Singleton Prisma

## Metadatos

- Estado: Aprobado
- Responsable: Usuario
- Fecha: 2026-10-15
- Plan relacionado: `plan.md`

## Problema

La aplicación centraliza la mayoría de accesos a Prisma en
`src/app/lib/prisma.ts`, pero dicho módulo crea directamente un nuevo
`PrismaClient` al evaluarse. Durante las recargas de desarrollo de Next.js esto
puede generar instancias adicionales y aumentar el número de conexiones.

Además, tres módulos de reportes construyen sus propios clientes: salarios
mensuales mantiene un singleton local separado, asistencia crea una instancia
directa y ejecuta `$disconnect()` al finalizar cada solicitud, y asistencia por
horas crea otra instancia directa. Esto impide garantizar un único ciclo de
vida para Prisma dentro de cada contexto de servidor.

## Objetivo

La aplicación deberá compartir una única instancia de Prisma entre todos sus
consumidores de servidor, reutilizarla durante las recargas de desarrollo y
mantener las consultas, contratos y respuestas existentes.

## Alcance

### Incluido

- Instancia compartida de Prisma.
- Reutilización durante recargas en desarrollo.
- Una instancia por proceso o contexto de servidor en producción.
- Consolidación de los tres módulos de reportes inventariados.
- Eliminación de desconexiones por solicitud sobre el cliente compartido.
- Conservación de consultas, tipos exportados y respuestas.
- Verificación estática y TypeScript.

### Excluido

- Esquema Prisma, migraciones, SQL y datos.
- Dependencias.
- Cambios funcionales en reportes.
- Autenticación y autorización.
- Transformación de endpoints o Server Actions.
- Solución del bloqueo de `pnpm build`.
- Pruebas de carga o infraestructura de producción.

## Actores

| Actor | Necesidad o responsabilidad |
|---|---|
| Módulos de servidor | Acceder a la base de datos mediante el cliente compartido |
| Entorno de desarrollo | Reutilizar el cliente después de recargas de módulos |
| Proceso de producción | Compartir una instancia entre consumidores del mismo contexto |
| Desarrollador | Contar con un punto único para configurar y mantener Prisma |

## Supuestos y restricciones

- Prisma solo puede utilizarse desde código de servidor.
- No se cambiarán consultas ni contratos de respuesta.
- No se instalarán dependencias.
- No se leerán secretos ni archivos `.env`.
- `pnpm exec tsc --noEmit` será la validación de compilación.
- `pnpm build` queda excluido por el bloqueo preexistente de Prisma/Typed SQL.
- `MEMORY.md` contiene trabajo previo independiente y debe preservarse.

## Dependencias

- Prisma Client 6.
- Next.js 16 con App Router.
- Runtime Node.js para los módulos que consultan Prisma.
- Módulo compartido `src/app/lib/prisma.ts`.

## Requisitos técnicos

### REQ-PRI-001: Reutilización durante desarrollo

- Patrón EARS: Dirigido por estado
- Prioridad: Obligatorio
- Requisito: Mientras la aplicación se ejecute en modo de desarrollo, cuando
  el módulo compartido de Prisma vuelva a evaluarse, el sistema deberá
  reutilizar la instancia previamente registrada en el contexto global del
  servidor.
- Justificación: Evitar clientes y conexiones adicionales durante las recargas
  de Next.js.
- Dependencias: Prisma Client y runtime Node.js.
- Criterios relacionados: `AC-001`
- Estado: Aprobado

### REQ-PRI-002: Instancia por contexto de producción

- Patrón EARS: Dirigido por evento
- Prioridad: Obligatorio
- Requisito: Cuando se inicialice un proceso o contexto de servidor en
  producción, el sistema deberá crear una instancia de Prisma y compartirla
  entre todos los consumidores cargados en ese contexto.
- Justificación: Mantener un ciclo de vida único sin asumir que distintos
  procesos o instancias serverless comparten memoria.
- Dependencias: `REQ-PRI-001`.
- Criterios relacionados: `AC-002`
- Estado: Aprobado

### REQ-PRI-003: Punto único de construcción

- Patrón EARS: Ubicuo
- Prioridad: Obligatorio
- Requisito: El código de aplicación bajo `src/` deberá construir
  `PrismaClient` únicamente en el módulo compartido de Prisma.
- Justificación: Evitar clientes independientes y configuraciones duplicadas.
- Dependencias: Ninguna.
- Criterios relacionados: `AC-003`
- Estado: Aprobado

### REQ-PRI-004: Uso compartido en reportes

- Patrón EARS: Dirigido por evento
- Prioridad: Obligatorio
- Requisito: Cuando los reportes de salarios mensuales, asistencia o asistencia
  por horas accedan a la base de datos, el sistema deberá utilizar la instancia
  compartida de Prisma.
- Justificación: P1 aprobó consolidar las tres construcciones locales
  inventariadas.
- Dependencias: `REQ-PRI-003`.
- Criterios relacionados: `AC-004`
- Estado: Aprobado

### REQ-PRI-005: Ciclo de vida de la conexión compartida

- Patrón EARS: Dirigido por evento
- Prioridad: Obligatorio
- Requisito: Cuando finalice una consulta o solicitud individual, el sistema
  deberá mantener disponible la instancia compartida de Prisma para los
  consumidores posteriores del mismo contexto de servidor.
- Justificación: Un `$disconnect()` por solicitud cerraría el cliente utilizado
  por otros módulos.
- Dependencias: `REQ-PRI-003`, `REQ-PRI-004`.
- Criterios relacionados: `AC-005`
- Estado: Aprobado

### REQ-PRI-006: Compatibilidad de contratos

- Patrón EARS: Ubicuo
- Prioridad: Obligatorio
- Requisito: El sistema deberá conservar las firmas exportadas, consultas,
  estructuras de respuesta y manejo de errores existentes en los tres módulos
  de reportes incluidos.
- Justificación: El cambio es de infraestructura y no debe alterar
  comportamiento funcional.
- Dependencias: `REQ-PRI-004`.
- Criterios relacionados: `AC-006`
- Estado: Aprobado

### REQ-PRI-007: Fallo de inicialización

- Patrón EARS: Comportamiento no deseado
- Prioridad: Obligatorio
- Requisito: Si Prisma no puede inicializarse, el sistema deberá propagar el
  error al flujo de manejo existente sin crear clientes alternativos.
- Justificación: Un fallback local ocultaría el fallo y rompería la garantía de
  instancia única.
- Dependencias: `REQ-PRI-003`.
- Criterios relacionados: `AC-007`
- Estado: Aprobado

## Requisitos no funcionales

### REQ-PRI-N001: Límite de servidor

- Patrón EARS: Ubicuo
- Categoría: Seguridad
- Requisito: El módulo compartido de Prisma deberá permanecer fuera del código
  ejecutado en el navegador.
- Métrica o límite: Cero construcciones o importaciones ejecutables de Prisma
  Client en módulos marcados con `"use client"`.
- Criterios relacionados: `AC-008`
- Estado: Aprobado

### REQ-PRI-N002: Validación TypeScript

- Patrón EARS: Dirigido por evento
- Categoría: Compatibilidad
- Requisito: Cuando finalice la implementación, el sistema deberá compilar
  mediante `pnpm exec tsc --noEmit` con cero errores.
- Métrica o límite: Cero errores TypeScript.
- Criterios relacionados: `AC-009`
- Estado: Aprobado

### REQ-PRI-N003: Privacidad de registros

- Patrón EARS: Ubicuo
- Categoría: Seguridad
- Requisito: La configuración del cliente compartido no deberá registrar
  cadenas de conexión, credenciales ni contenidos completos de consultas que
  contengan información sensible.
- Métrica o límite: Cero registros explícitos de secretos o cuerpos de
  consultas agregados por este cambio.
- Criterios relacionados: `AC-010`
- Estado: Aprobado

## Reglas técnicas

| ID | Regla | Fuente |
|---|---|---|
| `BR-001` | Solo `src/app/lib/prisma.ts` puede construir `PrismaClient` | P1 aprobada |
| `BR-002` | Los consumidores no ejecutan `$disconnect()` al terminar solicitudes individuales | Ciclo de vida compartido |
| `BR-003` | El singleton aplica por proceso o contexto; no entre procesos independientes | Restricción del runtime |
| `BR-004` | Las consultas y respuestas de reportes no cambian | Alcance aprobado |
| `BR-005` | El cambio no incorpora configuración explícita de logging | P2=a |

## Casos límite y errores

| ID | Condición | Respuesta esperada | Requisito |
|---|---|---|---|
| `EDGE-001` | Next.js reevalúa el módulo durante desarrollo | Reutilizar la instancia global existente | `REQ-PRI-001` |
| `EDGE-002` | Se inicia un proceso de producción independiente | Crear una instancia para ese contexto | `REQ-PRI-002` |
| `EDGE-003` | Finaliza `getAsistencia` | No desconectar el cliente compartido | `REQ-PRI-005` |
| `EDGE-004` | Falla la inicialización de Prisma | Propagar el error sin cliente alternativo | `REQ-PRI-007` |
| `EDGE-005` | Un módulo cliente intenta depender de Prisma | Impedir que Prisma forme parte del código del navegador | `REQ-PRI-N001` |

## Datos y privacidad

- Datos procesados: el cambio no incorpora nuevos datos; Prisma continúa
  procesando datos de empleados, salarios y asistencia mediante las consultas
  existentes.
- Clasificación: sensible.
- Retención: sin cambios.
- Controles requeridos: no leer `.env`, no registrar cadenas de conexión,
  credenciales o consultas completas; mantener Prisma en servidor.

## Preguntas resueltas

- **P1.** Consolidar las tres construcciones locales: **Sí**.
- **P2.** Política de logging: **sin configuración explícita**.

No hay preguntas abiertas para esta etapa.

## Matriz de trazabilidad

| Requisito | Diseño | Tarea | Criterio | Estado |
|---|---|---|---|---|
| `REQ-PRI-001` | `DES-001` | `TASK-001` | `AC-001` | Aprobado |
| `REQ-PRI-002` | `DES-001` | `TASK-001` | `AC-002` | Aprobado |
| `REQ-PRI-003` | `DES-001`, `DES-002` | `TASK-001`–`004` | `AC-003` | Aprobado |
| `REQ-PRI-004` | `DES-002` | `TASK-002`–`004` | `AC-004` | Aprobado |
| `REQ-PRI-005` | `DES-003` | `TASK-003` | `AC-005` | Aprobado |
| `REQ-PRI-006` | `DES-002`, `DES-006` | `TASK-002`–`005` | `AC-006` | Aprobado |
| `REQ-PRI-007` | `DES-001` | `TASK-001`, `TASK-005` | `AC-007` | Aprobado |
| `REQ-PRI-N001` | `DES-005` | `TASK-005` | `AC-008` | Aprobado |
| `REQ-PRI-N002` | `DES-006` | `TASK-005` | `AC-009` | Aprobado |
| `REQ-PRI-N003` | `DES-004`, `DES-006` | `TASK-001`, `TASK-002`, `TASK-005` | `AC-010` | Aprobado |

## Aprobación

- Aprobado por: Usuario
- Fecha: 2026-10-15
- Observaciones: P1=Sí; P2=a (sin configuración explícita de logs).
