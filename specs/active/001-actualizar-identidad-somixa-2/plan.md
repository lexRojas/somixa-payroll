# Plan inicial: 001 Actualizar identidad SOMIXA 2.0

## Metadatos

- Estado: Aprobado
- Tipo: Funcional y visual
- Responsable: Usuario
- Fecha: 2026-10-14

## Solicitud original

Cambiar el título y el brand del proyecto para identificar la aplicación como
SOMIXA V2.0.

## Objetivo preliminar

Comunicar consistentemente la versión 2.0 mediante el brand visible de la barra
de navegación y el título mostrado en la pestaña del navegador.

## Alcance preliminar

### Incluido

- Cambiar el brand principal a `Planillas SOMIXA V2.0`.
- Cambiar el título del documento a `SOMIXA 2.0`.
- Aplicar el título a los grupos principal, inicio de sesión, registro y cierre
  de sesión.

### Excluido

- Footer y logotipo.
- Correos, reportes y boletas de pago.
- Nombre o versión de `package.json`.
- Funcionalidad, autenticación y base de datos.

## Contexto por investigar

| Área o archivo | Motivo | Tipo de acceso |
|---|---|---|
| `src/components/menu.tsx` | Contiene el brand principal actual. | Solo lectura |
| `src/app/(home)/layout.tsx` | Contiene los metadatos del grupo principal. | Solo lectura |
| `src/app/(login)/login/layout.tsx` | Contiene los metadatos de login. | Solo lectura |
| `src/app/(enroll)/enroll/layout.tsx` | Contiene los metadatos de registro. | Solo lectura |
| `src/app/(close)/close/layout.tsx` | Contiene los metadatos de cierre. | Solo lectura |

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

- Se conserva la especificación activa `001` porque corresponde al mismo
  cambio y no debe duplicarse.
- Los textos exactos ya aprobados son `Planillas SOMIXA V2.0` para el brand y
  `SOMIXA 2.0` para la pestaña.
- El cambio debe ser exclusivamente visual y de metadatos.

## Riesgos iniciales

| ID | Riesgo | Impacto | Tratamiento propuesto |
|---|---|---|---|
| `RISK-001` | Omitir uno de los grupos de rutas. | Medio | Verificar los cuatro layouts identificados. |
| `RISK-002` | Usar cadenas diferentes a las aprobadas. | Medio | Comparar literalmente los textos durante las pruebas. |
| `RISK-003` | Modificar otras referencias corporativas. | Bajo | Limitar el cambio a los cinco archivos identificados. |

## Preguntas abiertas

No hay preguntas abiertas para esta etapa.

## Aprobación

- Aprobado por: Usuario
- Fecha: 2026-10-14
- Observaciones: Se continúa la especificación existente `001` por corresponder
  al mismo cambio.
