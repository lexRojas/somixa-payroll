# Diseño técnico: 001 Actualizar identidad SOMIXA 2.0

## Metadatos

- Estado: Aprobado
- Especificación: `specification.md`
- Responsable: OpenCode
- Fecha: 2026-10-14

## Contexto técnico

La aplicación usa Next.js 16 con App Router. El brand principal se representa
como texto estático dentro del componente compartido `MenuBar`. Cada grupo de
rutas define actualmente su propio objeto estático `metadata` con el título
`SOMIXA`.

El cambio no requiere modificar rutas, estado, contratos, servicios, Prisma ni
la base de datos.

## Solución propuesta

1. Sustituir el texto visible `Planillas SOMIXA` por
   `Planillas SOMIXA V2.0` en la barra de navegación principal.
2. Sustituir el valor estático `SOMIXA` por `SOMIXA 2.0` en los metadatos de
   cada uno de los cuatro grupos de rutas.
3. Mantener sin cambios las descripciones de metadatos y cualquier otra
   referencia a SOMIXA fuera del alcance aprobado.

Se realizarán sustituciones directas y localizadas. No se creará una constante
compartida porque el alcance contiene únicamente textos estáticos en cinco
archivos y una abstracción adicional no aporta valor para este cambio.

## Decisiones de diseño

### DES-001: Actualizar el brand en el componente compartido

- Requisitos relacionados: `REQ-BRAND-001`
- Decisión: Cambiar únicamente el contenido textual del elemento que acompaña
  al logotipo en `MenuBar`.
- Motivo: El componente ya centraliza el brand mostrado en la navegación
  principal.
- Consecuencias: Todas las páginas que usan `MenuBar` mostrarán el nuevo texto.

### DES-002: Actualizar metadatos en cada grupo de rutas

- Requisitos relacionados: `REQ-BRAND-002`
- Decisión: Mantener la definición estática de `metadata` existente en cada
  layout y cambiar únicamente su propiedad `title`.
- Motivo: Respeta la arquitectura actual y garantiza el mismo título en los
  cuatro grupos sin introducir una refactorización fuera de alcance.
- Consecuencias: Las pestañas de las rutas principales y públicas mostrarán
  `SOMIXA 2.0`.

## Componentes y archivos afectados

| Componente o archivo | Cambio previsto | Requisitos |
|---|---|---|
| `src/components/menu.tsx` | Cambiar el brand a `Planillas SOMIXA V2.0`. | `REQ-BRAND-001` |
| `src/app/(home)/layout.tsx` | Cambiar `metadata.title` a `SOMIXA 2.0`. | `REQ-BRAND-002` |
| `src/app/(login)/login/layout.tsx` | Cambiar `metadata.title` a `SOMIXA 2.0`. | `REQ-BRAND-002` |
| `src/app/(enroll)/enroll/layout.tsx` | Cambiar `metadata.title` a `SOMIXA 2.0`. | `REQ-BRAND-002` |
| `src/app/(close)/close/layout.tsx` | Cambiar `metadata.title` a `SOMIXA 2.0`. | `REQ-BRAND-002` |

## Modelo de datos

- Cambios de esquema: Ninguno.
- Migración: No aplica.
- Compatibilidad: No se modifican contratos ni datos persistidos.
- Recuperación ante fallos: Revertir exclusivamente los cinco cambios de texto.

## Contratos e interfaces

No se modifican Server Actions, Route Handlers, propiedades públicas ni tipos.

## Seguridad y privacidad

- Autenticación: Sin cambios.
- Autorización: Sin cambios.
- Validación de entrada: No aplica.
- Datos sensibles: No se procesan datos.
- Registro y auditoría: No aplica.

## Alternativas consideradas

| Alternativa | Ventajas | Desventajas | Motivo de descarte |
|---|---|---|---|
| Crear una constante global para ambos textos | Centraliza la identidad. | Añade estructura para cinco valores estáticos y mezcla dos textos diferentes. | Complejidad innecesaria para el alcance. |
| Definir metadatos solo en un layout raíz nuevo | Centraliza el título. | Requiere cambiar la estructura actual de grupos de rutas. | Refactorización fuera de alcance. |
| Sustituciones directas localizadas | Cambio mínimo y consistente con el código actual. | El título permanece repetido en cuatro layouts. | Alternativa seleccionada. |

## Riesgos y mitigaciones

| Riesgo | Probabilidad | Impacto | Mitigación |
|---|---|---|---|
| Omitir uno de los grupos de rutas. | Baja | Medio | Modificar y verificar los cuatro layouts identificados. |
| Alterar otras referencias corporativas a SOMIXA. | Baja | Bajo | Limitar el cambio a los cinco archivos indicados. |
| Diferencias de mayúsculas o puntuación. | Baja | Medio | Comparar con los textos exactos de la especificación. |

## Estrategia de validación

| Requisito | Tipo de validación | Evidencia esperada |
|---|---|---|
| `REQ-BRAND-001` | Inspección de interfaz y código. | El menú muestra exactamente `Planillas SOMIXA V2.0`. |
| `REQ-BRAND-002` | Inspección de metadatos y pestañas. | Los cuatro grupos muestran exactamente `SOMIXA 2.0`. |

La validación funcional propuesta comprobará las rutas principal, login,
registro y cierre. Las comprobaciones automatizadas disponibles se definirán en
las tareas y se ejecutarán únicamente con aprobación.

## Despliegue y reversión

- Secuencia de despliegue: Publicar junto con la siguiente versión de la
  aplicación.
- Compatibilidad progresiva: No aplica; el cambio es únicamente visual.
- Estrategia de reversión: Restaurar los cinco textos anteriores.

## Aprobación

- Aprobado por: Usuario
- Fecha: 2026-10-14
- Observaciones: Diseño aprobado. La aprobación no autoriza todavía la
  implementación.
