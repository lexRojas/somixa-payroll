# Tareas: 004 Singleton Prisma

## Reglas

- Cada tarea se limita al alcance aprobado.
- No se cambiarán consultas, contratos ni datos.
- No se ejecutarán migraciones, SQL ni instalaciones.
- `MEMORY.md` se preservará como cambio previo independiente.
- Las tareas solo se ejecutarán después de la aprobación independiente de
  implementación.

## Tareas

- [x] **TASK-001 — Implementar el singleton central**
  - Requisitos: `REQ-PRI-001`, `REQ-PRI-002`, `REQ-PRI-003`, `REQ-PRI-007`,
    `REQ-PRI-N003`
  - Diseño: `DES-001`, `DES-004`
  - Objetivo: adaptar `src/app/lib/prisma.ts` para reutilizar la instancia
    guardada en `globalThis` durante desarrollo y mantener una instancia por
    contexto en producción.
  - Archivo previsto: `src/app/lib/prisma.ts`
  - Cambios: tipar la propiedad global, reutilizar o construir la instancia,
    registrarla solo fuera de producción, mantener el export por defecto y no
    añadir logging explícito ni fallback.
  - Dependencias: ninguna.
  - Riesgos: error de tipado global o alterar el export consumido por 49
    archivos.
  - Validación: revisión estática del patrón y TypeScript en `TASK-005`.
  - Criterio de finalización: el módulo conserva su export por defecto y es la
    única fuente prevista de construcción.
  - Requiere aprobación: Sí, dentro de la etapa futura de implementación.

- [x] **TASK-002 — Consolidar el reporte de salarios mensuales**
  - Requisitos: `REQ-PRI-003`, `REQ-PRI-004`, `REQ-PRI-006`, `REQ-PRI-N003`
  - Diseño: `DES-002`, `DES-004`
  - Objetivo: reemplazar el singleton local de salarios por el cliente
    compartido.
  - Archivo previsto:
    `src/app/(home)/reportes/salarios_mes/salarios.ts`
  - Cambios: conservar `Prisma`, eliminar `PrismaClient`, `globalForPrisma`, la
    construcción local y `log: ["error"]`, e importar el singleton.
  - Dependencias: `TASK-001`.
  - Riesgos: modificar accidentalmente la consulta SQL o el manejo de errores.
  - Validación: diff limitado a imports e inicialización; firma, SQL y
    respuestas sin cambios.
  - Criterio de finalización: el reporte usa el singleton central y mantiene su
    contrato.
  - Requiere aprobación: Sí, dentro de la etapa futura de implementación.

- [x] **TASK-003 — Consolidar el reporte de asistencia**
  - Requisitos: `REQ-PRI-003`, `REQ-PRI-004`, `REQ-PRI-005`, `REQ-PRI-006`
  - Diseño: `DES-002`, `DES-003`
  - Objetivo: usar el singleton central y eliminar la desconexión por solicitud.
  - Archivo previsto: `src/app/(home)/reportes/asistencia/asistencia.ts`
  - Cambios: eliminar la construcción local de `PrismaClient`, importar el
    singleton y eliminar el bloque `finally` con `$disconnect()`.
  - Dependencias: `TASK-001`.
  - Riesgos: dejar una desconexión residual o alterar la consulta.
  - Validación: grep de `$disconnect(` y revisión del diff.
  - Criterio de finalización: `getAsistencia` mantiene su consulta y respuesta
    sin cerrar el cliente compartido.
  - Requiere aprobación: Sí, dentro de la etapa futura de implementación.

- [x] **TASK-004 — Consolidar el reporte de asistencia por horas**
  - Requisitos: `REQ-PRI-003`, `REQ-PRI-004`, `REQ-PRI-006`
  - Diseño: `DES-002`
  - Objetivo: reemplazar la construcción local por el singleton central.
  - Archivo previsto:
    `src/app/(home)/reportes/asistencia_horas/asistencia_horas_filtros.ts`
  - Cambios: conservar `Prisma`, eliminar `PrismaClient` y la construcción
    local, e importar el singleton.
  - Dependencias: `TASK-001`.
  - Riesgos: modificar accidentalmente filtros, consultas o contratos.
  - Validación: diff limitado a imports e inicialización.
  - Criterio de finalización: ambas funciones del reporte usan el singleton y
    mantienen sus contratos.
  - Requiere aprobación: Sí, dentro de la etapa futura de implementación.

- [x] **TASK-005 — Validación transversal**
  - Requisitos: Todos.
  - Diseño: `DES-005`, `DES-006`
  - Objetivo: verificar el resultado completo sin consultar datos sensibles.
  - Archivos previstos: ninguno.
  - Dependencias: `TASK-001`–`TASK-004`.
  - Comandos/procedimientos:
    1. Buscar `new PrismaClient` en `src/`: una coincidencia en
       `src/app/lib/prisma.ts`.
    2. Buscar `$disconnect(` en `src/`: cero coincidencias.
    3. Buscar archivos `"use client"` que importen el singleton o construyan
       Prisma: cero coincidencias.
    4. Buscar configuración `log:` en el singleton: cero coincidencias.
    5. Revisar el diff de los cuatro archivos para confirmar que no cambiaron
       consultas, firmas ni respuestas.
    6. Ejecutar `pnpm exec tsc --noEmit`: cero errores.
    7. Ejecutar `git diff --check`: cero errores de formato del diff.
  - Riesgos: `pnpm build` continúa excluido y no hay suite automatizada.
  - Criterio de finalización: todas las comprobaciones previstas pasan y se
    registra la evidencia.
  - Requiere aprobación: Sí, dentro de la etapa futura de implementación y
    pruebas.

## Dependencias entre tareas

```text
TASK-001 ─┬─> TASK-002 ─┐
          ├─> TASK-003 ─┼─> TASK-005
          └─> TASK-004 ─┘
```

## Archivos de implementación previstos

```text
src/app/lib/prisma.ts
src/app/(home)/reportes/salarios_mes/salarios.ts
src/app/(home)/reportes/asistencia/asistencia.ts
src/app/(home)/reportes/asistencia_horas/asistencia_horas_filtros.ts
```

No se prevén cambios en otros archivos de código.

## Seguimiento

| Tarea | Estado | Evidencia | Observaciones |
|---|---|---|---|
| `TASK-001` | Completada | Singleton con reutilización por `globalThis`; una única construcción verificada | Sin logging explícito ni fallback |
| `TASK-002` | Completada | `salarios.ts` importa `@/app/lib/prisma`; diff limitado a imports/inicialización | Consulta y contrato intactos |
| `TASK-003` | Completada | `asistencia.ts` importa el singleton; grep de `$disconnect(` = 0 | Consulta y contrato intactos |
| `TASK-004` | Completada | `asistencia_horas_filtros.ts` importa el singleton | Consultas, filtros y contratos intactos |
| `TASK-005` | Completada | `tsc --noEmit` = 0 errores; `git diff --check` = 0 errores; una construcción; cero desconexiones; cero usos en `use client`; sin `log:` | Recorrido manual P3 queda en aceptación |

## Riesgos y supuestos

- No se probará identidad entre procesos independientes porque el singleton se
  limita a cada contexto.
- No se consultará la base de datos durante la validación automática.
- La comprobación funcional de los reportes podrá incluirse como recorrido
  manual en el plan de aceptación.
- `pnpm build` seguirá excluido por el bloqueo preexistente.

## Preguntas abiertas

No hay preguntas abiertas para esta etapa.

## Aprobación

- Aprobado por: Usuario
- Fecha: 2026-10-15
- Observaciones: Cinco tareas aprobadas; su ejecución requiere autorización
  independiente tras la revisión de preparación.
