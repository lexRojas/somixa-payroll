# Diseño técnico: 004 Singleton Prisma

## Metadatos

- Estado: Aprobado
- Especificación: `specification.md`
- Responsable: Usuario
- Fecha: 2026-10-15

## Contexto técnico

- `src/app/lib/prisma.ts` crea actualmente un `PrismaClient` nuevo cada vez que
  se evalúa el módulo.
- 49 archivos consumen ese módulo compartido.
- Existen tres construcciones adicionales:
  - `salarios_mes/salarios.ts`: singleton local con `log: ["error"]`;
  - `asistencia/asistencia.ts`: instancia directa y `$disconnect()` por
    consulta;
  - `asistencia_horas/asistencia_horas_filtros.ts`: instancia directa.
- No se encontraron importaciones ni construcciones de Prisma en archivos
  marcados con `"use client"`.
- Solo existe un `$disconnect()` bajo `src/`, ubicado en `getAsistencia`.
- La guía de Next.js 16 confirma que todo import de un módulo `"use client"`
  entra al bundle cliente y recomienda proteger código exclusivo de servidor.
  El paquete opcional `server-only` no está instalado y añadir dependencias
  está fuera del alcance aprobado.
- El singleton garantiza una instancia por proceso o contexto de ejecución; no
  comparte memoria entre procesos, contenedores o funciones serverless
  distintas.

## Solución propuesta

1. `src/app/lib/prisma.ts` tipará `globalThis` con una propiedad opcional para
   Prisma.
2. El módulo reutilizará esa propiedad si ya existe; de lo contrario construirá
   el cliente.
3. En desarrollo almacenará el cliente en `globalThis` para sobrevivir a
   reevaluaciones por HMR.
4. En producción no escribirá en `globalThis`; el caché del módulo compartirá
   la instancia dentro del contexto.
5. No se agregará configuración explícita de logging (`P2=a`).
6. Los tres reportes eliminarán su construcción local e importarán el cliente
   compartido.
7. `getAsistencia` dejará de ejecutar `$disconnect()` al finalizar cada
   consulta.
8. Las consultas, firmas, tipos, respuestas y manejo de errores permanecerán
   sin cambios.

## Decisiones de diseño

### DES-001: Singleton central

- Requisitos relacionados: `REQ-PRI-001`, `REQ-PRI-002`, `REQ-PRI-003`,
  `REQ-PRI-007`.
- Decisión:

```ts
import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma?: PrismaClient;
};

const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}

export default prisma;
```

- Motivo: patrón compatible con módulos de Node.js que evita clientes
  adicionales durante HMR.
- Consecuencias: una instancia reutilizada en desarrollo y una instancia por
  proceso/contexto en producción; los errores se propagan sin fallback.

### DES-002: Migración de consumidores directos

- Requisitos relacionados: `REQ-PRI-003`, `REQ-PRI-004`, `REQ-PRI-006`.
- Decisión:
  - `salarios.ts`: conservar `Prisma`, eliminar `PrismaClient`, el singleton
    local y `log: ["error"]`; importar `prisma` desde `@/app/lib/prisma`;
  - `asistencia.ts`: eliminar `PrismaClient`; importar el singleton;
  - `asistencia_horas_filtros.ts`: conservar `Prisma`, eliminar
    `PrismaClient`; importar el singleton.
- Motivo: consolidar todos los accesos sin modificar consultas ni contratos.
- Consecuencias: los tres módulos comparten el ciclo de vida común.

### DES-003: Sin desconexión por solicitud

- Requisitos relacionados: `REQ-PRI-005`.
- Decisión: eliminar el bloque `finally` con `prisma.$disconnect()` de
  `getAsistencia`.
- Motivo: desconectar un singleton al finalizar una consulta puede invalidarlo
  para consumidores posteriores.
- Consecuencias: la liberación final de conexiones corresponde al ciclo de
  vida del proceso, no a cada función.

### DES-004: Sin logging explícito

- Requisitos relacionados: `REQ-PRI-N003`.
- Decisión: construir `PrismaClient` sin la opción `log`.
- Motivo: P2=a; evita extender el logging particular de un reporte a toda la
  aplicación.
- Consecuencias: `salarios.ts` deja de solicitar logs internos de error, pero
  conserva su `catch`, `console.error` y contrato de error actuales.

### DES-005: Límite servidor/cliente

- Requisitos relacionados: `REQ-PRI-N001`.
- Decisión:
  - mantener Prisma en el módulo de servidor existente;
  - conservar `"use server"` en los tres reportes;
  - verificar que ningún archivo `"use client"` importe el singleton ni
    construya Prisma;
  - no añadir `server-only`, porque no está instalado y las dependencias están
    fuera del alcance.
- Motivo: respetar el límite de Next.js 16 sin ampliar dependencias.
- Consecuencias: el límite se protege mediante estructura, directivas
  existentes y validación estática; no mediante el marcador opcional
  `server-only`.

### DES-006: Validación sin acceso a datos

- Requisitos relacionados: `REQ-PRI-006`, `REQ-PRI-N002`, `REQ-PRI-N003`.
- Decisión: validar con TypeScript y búsquedas estáticas, sin ejecutar consultas
  contra la base de datos.
- Motivo: el cambio no requiere inspeccionar datos, ejecutar SQL ni leer
  secretos.
- Consecuencias: la comprobación funcional de reportes podrá hacerse
  manualmente por el usuario durante aceptación.

## Componentes y archivos afectados

| Componente o archivo | Cambio previsto | Requisitos |
|---|---|---|
| `src/app/lib/prisma.ts` | Implementar singleton mediante `globalThis` | `001`, `002`, `003`, `007`, `N003` |
| `src/app/(home)/reportes/salarios_mes/salarios.ts` | Importar singleton y eliminar implementación local | `003`, `004`, `006` |
| `src/app/(home)/reportes/asistencia/asistencia.ts` | Importar singleton y eliminar instancia + `$disconnect()` | `003`, `004`, `005`, `006` |
| `src/app/(home)/reportes/asistencia_horas/asistencia_horas_filtros.ts` | Importar singleton y eliminar instancia local | `003`, `004`, `006` |
| `specs/active/004-singleton-prisma/` | Documentación y evidencias SDD | Todos |

No se prevén otros archivos de implementación.

## Modelo de datos

- Cambios de esquema: ninguno.
- Migraciones: ninguna.
- SQL: las consultas existentes permanecen intactas.
- Compatibilidad: no cambia el Prisma Client generado.
- Recuperación ante fallos: revertir los cuatro archivos restaura la
  inicialización anterior; no hay cambios de datos que revertir.

## Contratos e interfaces

No se crean APIs ni contratos nuevos. Se conservan:

- exportación por defecto de `prisma`;
- `getSalariosAnuales(año, activo)`;
- `getAsistencia(mes, año)`;
- `getPeriodosPago()`;
- `getHorasLaboradas(...)`;
- tipos exportados y estructuras de éxito/error;
- consultas ORM y `$queryRaw`.

## Seguridad y privacidad

- Autenticación: sin cambios.
- Autorización: sin cambios.
- Validación de entradas: sin cambios.
- Datos sensibles: Prisma permanece en servidor.
- Secretos: no se leerá ni modificará `.env`.
- Registro y auditoría: no se agrega logging explícito de Prisma.
- Bundle cliente: cero imports de Prisma desde archivos `"use client"`.

## Alternativas consideradas

| Alternativa | Ventajas | Desventajas | Motivo de descarte |
|---|---|---|---|
| Cambiar solo `prisma.ts` | Diff mínimo | Deja tres clientes fuera del singleton | Contradice P1 y `REQ-PRI-003` |
| Mantener singleton local de salarios | Conserva `log: ["error"]` local | Duplica ciclo de vida y configuración | P1 exige consolidación |
| Ejecutar `$disconnect()` después de cada consulta | Libera explícitamente conexiones | Invalida el cliente compartido y obliga a reconexiones | Incompatible con singleton |
| Guardar siempre en `globalThis`, incluso producción | Implementación uniforme | Estado global innecesario en producción | El caché de módulos es suficiente |
| Añadir `server-only` | Error temprano ante import cliente | Requiere una dependencia no instalada | Fuera del alcance |
| Crear wrapper/factory adicional | Facilita mocking | Más abstracción sin necesidad actual | Cambio mayor al solicitado |

## Riesgos y mitigaciones

| Riesgo | Probabilidad | Impacto | Mitigación |
|---|---|---|---|
| Instancia directa no migrada | Baja | Medio | grep final de `new PrismaClient` |
| `$disconnect()` residual | Baja | Alto | grep final de `$disconnect(` |
| Importación desde código cliente | Baja | Alto | búsqueda combinada de `"use client"` + Prisma |
| Cambio accidental en consultas | Baja | Medio | diff limitado a imports/inicialización |
| Error TypeScript por imports | Media | Bajo | `pnpm exec tsc --noEmit` |
| Falsa expectativa de singleton global entre procesos | Media | Medio | documentar alcance por contexto |
| Alterar `MEMORY.md` previo | Baja | Bajo | excluirlo expresamente del cambio |

## Estrategia de validación

| Requisito | Tipo de validación | Evidencia esperada |
|---|---|---|
| `REQ-PRI-001`, `002` | Revisión estática del patrón | Reutilización global solo fuera de producción |
| `REQ-PRI-003`, `004` | grep de `new PrismaClient` | Una coincidencia, en `src/app/lib/prisma.ts` |
| `REQ-PRI-005` | grep de `$disconnect(` | Cero coincidencias bajo `src/` |
| `REQ-PRI-006` | Revisión de diff | Consultas, firmas y respuestas sin cambios |
| `REQ-PRI-007` | Revisión estática | Sin `try/catch` o fallback en la construcción |
| `REQ-PRI-N001` | Búsqueda combinada | Cero imports/construcciones Prisma en `"use client"` |
| `REQ-PRI-N002` | `pnpm exec tsc --noEmit` | Cero errores |
| `REQ-PRI-N003` | Revisión de configuración | Sin opción `log` ni secretos agregados |

`pnpm build` queda excluido por el bloqueo preexistente documentado.

## Despliegue y reversión

- Secuencia de despliegue: implementar módulo compartido, migrar consumidores y
  validar.
- Compatibilidad progresiva: los consumidores existentes conservan el mismo
  export por defecto.
- Estrategia de reversión: revertir los cuatro archivos de código.
- Migraciones y datos: no aplican.

## Preguntas abiertas

No hay preguntas abiertas para esta etapa.

## Aprobación

- Aprobado por: Usuario
- Fecha: 2026-10-15
- Observaciones: Diseño aprobado sin dependencia `server-only` y sin logging
  explícito de Prisma.
