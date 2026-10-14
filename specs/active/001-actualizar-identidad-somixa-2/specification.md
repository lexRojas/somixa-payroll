# 001 Actualizar identidad SOMIXA 2.0

## Metadatos

- Estado: En validación
- Responsable: Usuario
- Fecha: 2026-10-14
- Especificación relacionada: Ninguna

## Problema

La interfaz identifica actualmente el producto como `Planillas SOMIXA` en la
barra de navegación y como `SOMIXA` en el título del documento. Estos textos no
comunican que la aplicación corresponde a la versión 2.0.

## Objetivo

Actualizar la identidad visible de la aplicación para mostrar el brand
`Planillas SOMIXA V2.0` y el título de documento `SOMIXA 2.0`.

## Alcance

### Incluido

- Actualizar el brand visible junto al logotipo en la barra de navegación
  principal.
- Actualizar el título del documento en el grupo principal de rutas.
- Actualizar el título del documento en los grupos de inicio de sesión,
  registro y cierre de sesión.

### Excluido

- Modificar el footer o el logotipo.
- Modificar textos de correos, reportes o boletas de pago.
- Modificar el nombre o la versión de `package.json`.
- Realizar cambios funcionales, de autenticación o de base de datos.

## Actores

| Actor | Necesidad o responsabilidad |
|---|---|
| Usuario de la aplicación | Identificar visualmente el producto y su versión. |

## Supuestos y restricciones

- Los textos deben respetar exactamente mayúsculas, espacios y puntuación.
- El cambio no debe alterar el comportamiento de navegación.
- La versión visible solicitada es `2.0`.

## Dependencias

- Barra de navegación compartida de la aplicación principal.
- Metadatos de los grupos de rutas de Next.js.

## Requisitos funcionales

### REQ-BRAND-001: Mostrar el brand principal

- Patrón EARS: Ubicuo
- Prioridad: Obligatorio
- Requisito: El sistema deberá mostrar el texto exacto `Planillas SOMIXA V2.0`
  junto al logotipo en la barra de navegación principal.
- Justificación: Identificar el producto y comunicar visualmente su versión.
- Dependencias: Barra de navegación principal.
- Criterios relacionados: `AC-001`, `AC-004`
- Estado: Aprobado

### REQ-BRAND-002: Mostrar el título del documento

- Patrón EARS: Estado
- Prioridad: Obligatorio
- Requisito: Mientras un usuario visite cualquier ruta de la aplicación, el
  sistema deberá mostrar el texto exacto `SOMIXA 2.0` como título del documento
  en la pestaña del navegador.
- Justificación: Mantener una identidad de versión consistente en todos los
  grupos de rutas.
- Dependencias: Metadatos de los grupos de rutas.
- Criterios relacionados: `AC-002`, `AC-003`, `AC-004`
- Estado: Aprobado

## Requisitos no funcionales

No se identifican requisitos no funcionales adicionales para este cambio.

## Reglas de negocio

| ID | Regla | Fuente |
|---|---|---|
| `BR-001` | El brand debe ser exactamente `Planillas SOMIXA V2.0`. | Solicitud del usuario |
| `BR-002` | El título del documento debe ser exactamente `SOMIXA 2.0`. | Solicitud del usuario |

## Casos límite y errores

| ID | Condición | Respuesta esperada | Requisito |
|---|---|---|---|
| `EDGE-001` | El usuario navega entre grupos de rutas. | El título permanece como `SOMIXA 2.0`. | `REQ-BRAND-002` |

## Datos y privacidad

- Datos procesados: Ninguno.
- Clasificación: No aplica.
- Retención: No aplica.
- Controles requeridos: No aplica.

## Preguntas abiertas

No hay preguntas abiertas.

## Criterios de aceptación

- `AC-001`: La barra de navegación principal muestra exactamente
  `Planillas SOMIXA V2.0` junto al logotipo.
- `AC-002`: Las rutas del grupo principal muestran exactamente `SOMIXA 2.0` en
  la pestaña del navegador.
- `AC-003`: Los grupos de inicio de sesión, registro y cierre de sesión muestran
  exactamente `SOMIXA 2.0` en la pestaña del navegador.
- `AC-004`: El footer, el logotipo, los correos, los reportes, las boletas y el
  comportamiento funcional permanecen sin cambios.

## Matriz de trazabilidad

| Requisito | Diseño | Tarea | Criterio | Estado |
|---|---|---|---|---|
| `REQ-BRAND-001` | `DES-001` | `TASK-002`, `TASK-004` | `AC-001`, `AC-004` | Aprobado |
| `REQ-BRAND-002` | `DES-002` | `TASK-001`, `TASK-003`, `TASK-004` | `AC-002`, `AC-003`, `AC-004` | Aprobado |

## Aprobación

- Aprobado por: Usuario
- Fecha: 2026-10-14
- Observaciones: Se aprueba la creación de la especificación; la aprobación no
  autoriza todavía el diseño ni la implementación.
