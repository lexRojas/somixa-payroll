# Diseño técnico — 008-configuracion-variables-sistema

## Estado

- Estado: Aprobado
- Fecha: 2026-10-16

## Decisiones

### DES-001 — Registro raíz

Crear `ConfiguracionSistema` como registro único que referencia la versión
vigente. Evita depender de múltiples banderas booleanas potencialmente
inconsistentes.

### DES-002 — Versiones inmutables

Crear `ConfiguracionSistemaVersion` con número único, factores `Decimal`, horas
de feriado, usuario y fecha. Las versiones no se editan, eliminan, restauran ni
reactivan.

### DES-003 — Horario versionado

Crear `HorarioSistemaVersion` con una fila por día, clave única por versión y
día, indicador laborable, horas `HH:mm` y almuerzo decimal.

Convención: `0=Domingo`, `1=Lunes`, ..., `6=Sábado`.

### DES-004 — Trazabilidad salarial

Agregar una relación opcional desde `LibroSalarios` y `LibroSalariosCCSS` a
`ConfiguracionSistemaVersion`. Los registros históricos existentes quedan con
referencia nula; los nuevos cálculos deben guardar una versión.

### DES-005 — Migración inicial

Crear una migración nueva que:

1. Cree los modelos de configuración y horario.
2. Agregue las referencias opcionales a libros salariales.
3. Inserte versión 1 con factores `1.50`, `2.00`, `3.00` y feriado `8.00`.
4. Inserte el horario actual normalizado por día real.
5. Cree el registro raíz apuntando a la versión 1.

No se modificarán migraciones históricas.

### DES-006 — Servicio central

Crear `src/app/lib/services/configuracionSistema.ts` con operaciones de lectura,
listado, validación y creación de versiones. Convertirá `Decimal` a `number` en
los contratos entregados al cliente.

### DES-007 — Server Actions

Crear `src/app/lib/actions/configuracionSistema.ts`. Las acciones verificarán
JWT, validarán entradas, registrarán el usuario y crearán la versión y el cambio
de puntero dentro de una transacción.

### DES-008 — Pantalla

Crear la ruta `/configuracion/variables` con formulario de factores, tabla de
horario, información de versión vigente e historial de solo lectura.

### DES-009 — Menú

Agregar un menú principal `Configuración` y el enlace `Variables del sistema`.

### DES-010 — Factores válidos

Validar `0.01..10.00` y `extra <= doble <= triple` tanto en cliente como en
servidor.

### DES-011 — Horarios y turnos nocturnos

Convertir `HH:mm` a minutos. Si salida es menor o igual que entrada, sumar 24
horas a la salida. La duración neta debe ser mayor que cero y menor o igual que
24 horas. Los días no laborables se normalizan a `00:00`, `00:00`, almuerzo 0.

### DES-012 — Precarga por día real

Crear una utilidad compartida que mapee las fechas del periodo a los horarios
mediante el día real de la semana. Usarla en Planilla Individual y Masiva al
iniciar, cambiar periodo o restablecer.

### DES-013 — Versión fija por cálculo

Cada proceso obtiene una vez la configuración vigente antes de recorrer
empleados y conserva su objeto y `versionId` hasta finalizar.

### DES-014 — Factores configurables

Sustituir las constantes `1.5`, `2` y `3` en planilla semanal, quincenal, CCSS y
script CCSS por los factores de la versión fijada.

### DES-015 — Horas de feriado configurables

Sustituir únicamente las constantes `8` que reconocen feriados obligatorios.
Conservar las reglas de ocho horas para jornada ordinaria, enfermedad pagada y
conversión de salario.

### DES-016 — Bloqueo seguro

Si falta el registro raíz, versión vigente o cualquiera de los siete horarios,
bloquear el cálculo antes de eliminar o crear registros de planilla.

### DES-017 — Sin efecto retroactivo

Las versiones nuevas solo afectan cálculos iniciados después de activarlas. No
se modifican montos ni referencias históricas.

## Modelos conceptuales

```text
ConfiguracionSistema
  └── versionVigente -> ConfiguracionSistemaVersion
                           ├── 7 HorarioSistemaVersion
                           ├── N LibroSalarios
                           └── N LibroSalariosCCSS
```

## Seguridad

- Todas las lecturas y mutaciones requieren sesión JWT válida.
- Cualquier perfil autenticado puede configurar durante esta versión.
- No se registrarán cuerpos completos ni información sensible.

## Riesgos y mitigaciones

- Configuración inválida: validación duplicada cliente/servidor.
- Cambios concurrentes: transacción al crear y activar versión.
- Resultados mixtos: versión fijada al iniciar cálculo.
- Falta de configuración: bloqueo antes de borrar planilla existente.
- Valores `8` con otros significados: reemplazo limitado y revisión de diff.
- Historial existente: claves foráneas opcionales.

## Trazabilidad

| Diseño | Requisitos |
|---|---|
| `DES-001`–`DES-005` | `REQ-CFG-002`–`006`, `025`–`030` |
| `DES-006`–`DES-008` | `REQ-CFG-002`–`015` |
| `DES-009` | `REQ-CFG-001` |
| `DES-010`, `DES-011` | `REQ-CFG-009`–`015` |
| `DES-012` | `REQ-CFG-016`–`018` |
| `DES-013`–`DES-015` | `REQ-CFG-019`–`027` |
| `DES-016` | `REQ-CFG-028` |
| `DES-017` | `REQ-CFG-004`, `025`, `030` |

## Preguntas abiertas

No quedan preguntas abiertas.
