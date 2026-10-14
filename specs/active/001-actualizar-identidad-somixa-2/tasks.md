# Tareas: 001 Actualizar identidad SOMIXA 2.0

## Metadatos

- Estado: Aprobado
- Responsable: Usuario
- Fecha: 2026-10-14

## Reglas

- Cada tarea debe limitarse al alcance aprobado.
- Los textos se comparan literalmente con los requisitos.
- No se modifican referencias corporativas fuera de los cinco archivos
  identificados.
- La implementación requiere una autorización independiente.

## Tareas

- [x] **TASK-001 — Verificar documentación local de Next.js**
  - Requisitos: Trabajo técnico para `REQ-BRAND-002`.
  - Diseño: `DES-002`.
  - Objetivo: Consultar la guía local de Next.js 16 relacionada con metadatos
    antes de editar los layouts.
  - Archivos previstos: Ninguno.
  - Dependencias: Ninguna.
  - Riesgos: Aplicar una convención obsoleta de metadatos.
  - Validación: Confirmar que la propiedad estática `metadata.title` continúa
    siendo válida.
  - Criterios de finalización: Guía relevante revisada y decisión confirmada.

- [x] **TASK-002 — Actualizar el brand principal**
  - Requisitos: `REQ-BRAND-001`.
  - Diseño: `DES-001`.
  - Objetivo: Mostrar `Planillas SOMIXA V2.0` junto al logotipo.
  - Archivos previstos: `src/components/menu.tsx`.
  - Dependencias: Ninguna.
  - Riesgos: Modificar estructura o estilos del menú accidentalmente.
  - Validación: Comparar literalmente el texto y revisar la diferencia.
  - Criterios de finalización: Solo el texto aprobado fue modificado.

- [x] **TASK-003 — Actualizar títulos del documento**
  - Requisitos: `REQ-BRAND-002`.
  - Diseño: `DES-002`.
  - Objetivo: Mostrar `SOMIXA 2.0` en los cuatro grupos de rutas.
  - Archivos previstos:
    - `src/app/(home)/layout.tsx`.
    - `src/app/(login)/login/layout.tsx`.
    - `src/app/(enroll)/enroll/layout.tsx`.
    - `src/app/(close)/close/layout.tsx`.
  - Dependencias: `TASK-001`.
  - Riesgos: Omitir un grupo o alterar la descripción de metadatos.
  - Validación: Comprobar los cuatro valores `metadata.title`.
  - Criterios de finalización: Los cuatro títulos coinciden literalmente con el
    requisito.

- [x] **TASK-004 — Revisar alcance y trazabilidad**
  - Requisitos: `REQ-BRAND-001`, `REQ-BRAND-002`.
  - Diseño: `DES-001`, `DES-002`.
  - Objetivo: Confirmar que el cambio satisface los requisitos sin ampliar el
    alcance.
  - Archivos previstos: Ninguno adicional.
  - Dependencias: `TASK-002`, `TASK-003`.
  - Riesgos: Incluir cambios ajenos en la evidencia.
  - Validación: Búsqueda estática y revisión dirigida de diferencias.
  - Criterios de finalización: Trazabilidad completa y cinco cambios de texto
    identificados.

## Dependencias entre tareas

```text
TASK-001 -> TASK-003
TASK-002 -> TASK-004
TASK-003 -> TASK-004
```

## Seguimiento

| Tarea | Estado | Evidencia | Observaciones |
|---|---|---|---|
| `TASK-001` | Completada | Guía local `14-metadata-and-og-images.md`, líneas 43-53. | La exportación estática `metadata` en layouts es válida. |
| `TASK-002` | Completada | Búsqueda estática y diferencia de `menu.tsx`. | Coincidencia literal confirmada. |
| `TASK-003` | Completada | Cuatro coincidencias estáticas y títulos del navegador en rutas públicas. | La ruta principal requiere autenticación para inspección visual. |
| `TASK-004` | Completada | Búsqueda sin valores anteriores y `git diff` dirigido. | Solo cambiaron los cinco textos aprobados. |

## Aprobación

- Aprobado por: Usuario
- Fecha: 2026-10-14
- Observaciones: La aprobación de tareas no autoriza todavía su ejecución.
