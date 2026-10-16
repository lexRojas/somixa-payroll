# Plan — 008-configuracion-variables-sistema

## Estado

- Estado: Implementado
- Fecha: 2026-10-16

## Tipo de cambio

Funcional y transversal, con cambios de esquema, migración, configuración de
negocio, pantallas de captura y procesos de cálculo salarial.

## Objetivo

Crear la opción `Configuración -> Variables del sistema`, en la ruta
`/configuracion/variables`, para administrar:

1. Factor de horas extras.
2. Factor de horas dobles.
3. Factor de horas triples.
4. Horas reconocidas por feriado obligatorio.
5. Horario estándar de entrada, salida y almuerzo por día de la semana.
6. Días laborables y no laborables.
7. Turnos nocturnos.
8. Historial inmutable de versiones de configuración.

## Decisiones aprobadas

| Pregunta | Decisión |
|---|---|
| P1 | Usar como semilla el horario actualmente predefinido. |
| P2 | Registrar el almuerzo en horas decimales. |
| P3 | Permitir turnos nocturnos; cuando salida sea menor o igual a entrada, pertenece al día siguiente. |
| P4 | Factores entre `0.01` y `10.00`, con extra menor o igual que doble y doble menor o igual que triple. |
| P5 | Horas de feriado entre `1` y `12`, permitiendo decimales. |
| P6 | Cada versión se activa inmediatamente al guardar. |
| P7 | `LibroSalarios` y `LibroSalariosCCSS` conservan la versión utilizada. |
| P8 | Cualquier usuario autenticado puede modificar, por ahora. |
| P9 | El historial es solo de consulta; no permite restaurar. |
| P10 | Sin configuración vigente válida se bloquea el cálculo. |
| P11 | Precarga en Planilla Individual y Planilla Masiva. |
| P12 | Textos exactos: `Configuración` y `Variables del sistema`. |

## Configuración inicial

### Factores

| Variable | Valor |
|---|---:|
| Factor de horas extras | 1.50 |
| Factor de horas dobles | 2.00 |
| Factor de horas triples | 3.00 |
| Horas reconocidas por feriado obligatorio | 8.00 |

### Horario semanal

El periodo actual se organiza de viernes a jueves. La configuración se
normalizará por día real de la semana:

| Día | Laborable | Entrada | Salida | Almuerzo (horas) |
|---|---:|---:|---:|---:|
| Lunes | Sí | 07:00 | 17:00 | 1 |
| Martes | Sí | 07:00 | 17:00 | 1 |
| Miércoles | Sí | 07:00 | 17:00 | 1 |
| Jueves | Sí | 07:00 | 17:00 | 1 |
| Viernes | Sí | 07:00 | 17:00 | 1 |
| Sábado | Sí | 07:00 | 12:00 | 0 |
| Domingo | No | 00:00 | 00:00 | 0 |

## Alcance incluido

- Modelos Prisma para versiones y horarios.
- Nueva migración con configuración inicial.
- Pantalla de configuración e historial.
- Menú principal `Configuración`.
- Servicio central de configuración.
- Precarga en digitación individual y masiva.
- Sustitución de factores en planilla semanal, quincenal, CCSS y script CCSS.
- Referencia de versión en `LibroSalarios` y `LibroSalariosCCSS`.
- Validación de turnos nocturnos y almuerzo decimal.
- Bloqueo seguro cuando no exista configuración vigente válida.

## Alcance excluido

- Corregir otros posibles errores de los cálculos salariales.
- Cambiar reglas de asistencia o deducciones.
- Modificar resultados de planillas históricas.
- Eliminar `unidad_pago`.
- Modificar migraciones históricas.
- Restaurar versiones anteriores.
- Restringir por perfil; por ahora basta una sesión válida.

## Áreas afectadas preliminares

- `prisma/schema.prisma` y una migración nueva.
- `src/components/menu.tsx`.
- Nueva ruta `src/app/(home)/configuracion/variables/`.
- Nuevo servicio de servidor para configuración.
- `src/app/(home)/procesos/planilla/page.tsx`.
- `src/app/(home)/procesos/planilla_masiva/page.tsx`.
- `src/app/(home)/procesos/aplicar_planilla/page.tsx`.
- `src/app/(home)/procesos/aplicar_planilla_mensual/page.tsx`.
- `src/controller/serverAction.ts`.
- `src/scripts/generar_planilla_ccss.ts`.

## Riesgos

- Una configuración incorrecta puede afectar todos los salarios.
- Un cambio durante un cálculo puede producir resultados mixtos si no se fija
  una versión al iniciar.
- Los turnos nocturnos requieren reemplazar la validación actual que exige que
  la salida sea posterior a la entrada en el mismo día.
- El almuerzo usa `parseInt` actualmente; debe conservar decimales.
- Solo deben sustituirse los valores `8` relacionados con feriados.
- La migración y la inserción inicial de datos requieren aprobación expresa
  antes de su ejecución.

## Etapas

1. Plan inicial — aprobado.
2. Requisitos EARS.
3. Diseño técnico.
4. Tareas de implementación.
5. Plan de pruebas y aceptación.
6. Revisión de preparación — aprobada.
7. Implementación y pruebas con autorización independiente.
8. Aceptación y archivo.

## Preguntas abiertas

No quedan preguntas abiertas en esta etapa.
