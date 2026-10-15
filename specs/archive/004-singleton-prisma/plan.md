# Plan inicial: 004 Singleton Prisma

## Metadatos

- Estado: Aprobado
- Tipo: Técnico transversal
- Responsable: Usuario
- Fecha: 2026-10-15

## Solicitud original

Implementar un singleton para Prisma siguiendo el flujo SDD del proyecto.

## Objetivo preliminar

Centralizar el acceso de servidor a Prisma en una única instancia compartida,
evitar instancias adicionales durante las recargas de desarrollo de Next.js y
eliminar las construcciones directas inventariadas fuera del módulo común.

## Alcance preliminar

### Incluido

- Convertir `src/app/lib/prisma.ts` en la única fuente de creación de
  `PrismaClient`.
- Reutilizar la instancia mediante `globalThis` durante desarrollo.
- Mantener una instancia normal por proceso o contexto de servidor en
  producción.
- Reemplazar las construcciones locales en:
  - `src/app/(home)/reportes/salarios_mes/salarios.ts`;
  - `src/app/(home)/reportes/asistencia/asistencia.ts`;
  - `src/app/(home)/reportes/asistencia_horas/asistencia_horas_filtros.ts`.
- Conservar las consultas, contratos exportados y manejo de errores existentes.
- Revisar el `$disconnect()` ejecutado al terminar `getAsistencia`, porque no
  debe cerrar una instancia compartida utilizada por otros módulos.
- Validar TypeScript y comprobar estáticamente que no queden construcciones
  directas fuera del módulo común.

### Excluido

- Cambios en `schema.prisma`, migraciones, SQL o datos.
- Instalación o actualización de dependencias.
- Cambios en consultas, reglas de negocio, respuestas o pantallas.
- Conversión de Route Handlers a Server Actions.
- Investigación del bloqueo conocido de `pnpm build`.
- Pruebas de carga o medición de conexiones en producción.

## Contexto investigado

| Área o archivo | Hallazgo | Tipo de acceso |
|---|---|---|
| `src/app/lib/prisma.ts` | Crea una instancia directa sin persistencia entre recargas | Solo lectura |
| `src/` | 49 consumidores importan el módulo compartido | Solo lectura |
| `reportes/salarios_mes/salarios.ts` | Implementa un singleton local con `log: ["error"]` | Solo lectura |
| `reportes/asistencia/asistencia.ts` | Crea una instancia directa y ejecuta `$disconnect()` en `finally` | Solo lectura |
| `reportes/asistencia_horas/asistencia_horas_filtros.ts` | Crea una instancia directa | Solo lectura |
| `package.json` | Prisma 6, Next.js 16; `build` incluye `prisma generate --sql` | Solo lectura |

## Etapas propuestas

| Orden | Etapa | Entregable | Condición de salida |
|---|---|---|---|
| 1 | Plan | `plan.md` | Plan aprobado |
| 2 | Requisitos | `specification.md` | Requisitos EARS aprobados |
| 3 | Diseño | `design.md` | Diseño aprobado |
| 4 | Tareas | `tasks.md` | Tareas aprobadas |
| 5 | Pruebas | `acceptance.md` | Plan de pruebas aprobado |
| 6 | Preparación | Resumen en pantalla | Sin bloqueos abiertos |

## Supuestos

- Prisma se ejecuta exclusivamente en código de servidor.
- No se requieren cambios de esquema, datos ni dependencias.
- Las consultas y contratos actuales deben conservarse sin cambios.
- `MEMORY.md` contiene una modificación previa independiente y no forma parte
  de esta especificación.
- La validación de compilación acordada es `pnpm exec tsc --noEmit`; el bloqueo
  preexistente de `pnpm build` queda fuera de alcance.

## Riesgos iniciales

| ID | Riesgo | Impacto | Tratamiento propuesto |
|---|---|---|---|
| `RISK-001` | Queda una construcción directa fuera del singleton | Medio | Inventario inicial y búsqueda final de `new PrismaClient` |
| `RISK-002` | Un consumidor cierra la instancia compartida con `$disconnect()` | Alto | Eliminar desconexiones por solicitud y verificar todos sus usos |
| `RISK-003` | Prisma se importa accidentalmente desde código cliente | Alto | Verificar límites de servidor y directivas existentes |
| `RISK-004` | Cambian consultas, tipos o respuestas durante el refactor | Medio | Limitar el cambio a inicialización/imports y validar TypeScript |
| `RISK-005` | La configuración local de logs difiere del módulo compartido | Bajo | Resolver una política única en el diseño, sin registrar datos sensibles |
| `RISK-006` | Se sobrescribe el cambio previo en `MEMORY.md` | Bajo | Preservar el archivo y excluirlo del alcance |

## Preguntas resueltas

- **P1.** ¿Consolidar también las tres construcciones locales de los reportes?
  **Respuesta:** Sí. Debe quedar una única fuente compartida.

No hay preguntas abiertas para esta etapa.

## Aprobación

- Aprobado por: Usuario
- Fecha: 2026-10-15
- Observaciones: P1 aprobada; consolidar las tres instancias locales.
