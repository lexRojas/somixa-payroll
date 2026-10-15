# Plan — 005-mejoras-ui-terminaciones

## Identificador y nombre
- Especificación: `005-mejoras-ui-terminaciones`
- Carpeta: `specs/active/005-mejoras-ui-terminaciones/`

## Tipo de cambio
Funcional (UI y reglas de presentación en menú y pantalla de Terminaciones).

## Objetivo
Ajustar menores de UI en el módulo de Procesos:
1. Renombrar menú `Procesos → Terminaciones` por `Procesos → Calculo de Terminaciones`.
2. Renombrar menú `Procesos → Ver Liquidaciones` por `Procesos → Aprobar Terminaciones`.
3. En la pantalla de Terminaciones:
   - Deshabilitar filas con salario bruto cero (checkbox desmarcado, sin edición ni interacción).
   - Agregar botón "Ver Terminaciones" junto a "Procesar Terminación" y "Salir", que navegue a `/procesos/ver_liquidaciones`.
   - Renombrar botón "Procesar Terminación" por "Guardar Calculo" (mismo comportamiento).

## Entregable esperado
- `src/components/menu.tsx`: textos de menú actualizados.
- `src/app/(home)/procesos/liquidacion/page.tsx`: botón renombrado, botón agregado, filas deshabilitadas por salario cero.
- `src/components/FilaSalario.tsx`: lógica de deshabilitado de fila por salario bruto cero (si corresponde).

## Alcance incluido
- Archivos de menú y pantalla de Terminaciones identificados en el descubrimiento.
- Consultas/lógica de presentación existentes (sin nuevos endpoints ni cambios de contrato de datos).

## Alcance excluido
- Migraciones SQL, cambios de esquema Prisma o datos reales.
- Renombrado de entidades de base de datos, campos de Prisma o rutas de API.
- Cambios de autenticación, autorización ni permisos.
- Cualquier cambio fuera de la UI descrita.

## Etapas previstas
1. Plan inicial → `plan.md` (aprobado)
2. Requisitos EARS → `specification.md`
3. Diseño técnico → `design.md`
4. Tareas de implementación → `tasks.md`
5. Plan de pruebas y aceptación → `acceptance.md`
6. Revisión de preparación
7. Implementación y pruebas (solo con aprobación explícita posterior)
8. Archivado (solo tras aceptación explícita)

## Riesgos y supuestos
- Los archivos localizados son los únicos que requieren cambios; si aparecen otros, se actualiza el alcance con aprobación.
- No hay migraciones ni cambios de datos.
- Se respeta el componente `FilaSalario` existente y sus props actuales.

## Preguntas abiertas del plan (respondidas por el usuario)
P1. Menú localizado en `src/components/menu.tsx` (líneas 67-68).
P2. "Ver Terminaciones" navega a `/procesos/ver_liquidaciones`.
P3. Salario cero = campo `salario.salario` (salario bruto) igual a 0.
P4. Fila con salario cero: checkbox desmarcado y sin edición/interacción; al marcar el checkbox se habilita edición y cálculo.
P5. "Guardar Calculo" mantiene la misma acción (`procesar`) que "Procesar Terminación".
P6. Pantalla localizada en `src/app/(home)/procesos/liquidacion/page.tsx`; fila en `src/components/FilaSalario.tsx`.
