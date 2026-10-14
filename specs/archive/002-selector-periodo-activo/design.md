# Diseño: 002 Selector global de periodo activo

## Metadatos

- Estado: Aprobado
- Tipo: Funcional y transversal
- Responsable: Usuario
- Fecha: 2026-10-14
- Especificación relacionada: `specification.md`

## Arquitectura propuesta

Separar la carga en servidor y el comportamiento interactivo en cliente:

```text
src/components/InfoPeriodo.tsx          → Server Component (carga datos)
src/components/SelectorPeriodo.tsx      → Client Component (<select>)
src/app/lib/actions/periodoPago.ts      → Server Action transaccional (nuevo)
```

### 1. `InfoPeriodo.tsx` — Server Component

- Consulta `prisma.periodoPago.findMany({ orderBy: { fechainicio: "asc" } })`.
- Identifica el periodo activo (`abierto === true`).
- Pasa `periodos` y `periodoActivoId` al componente cliente.
- Conserva su ubicación actual en el footer de `home/layout.tsx`.

### 2. `SelectorPeriodo.tsx` — Client Component

- Recibe `periodos: PeriodoPago[]` y `periodoActivoId: string | null`.
- Estado inicial: `periodoActivoId`.
- Opción placeholder `Seleccione un periodo` cuando no hay activo.
- Formato de opción: `ID - DD/MM/YYYY al DD/MM/YYYY`.
- Al cambiar:

  1. Bloquea el selector (`disabled`) mientras procesa.
  2. Invoca la Server Action.
  3. Éxito → actualiza estado y `router.refresh()`.
  4. Error → conserva el valor anterior y muestra el mensaje `No fue posible cambiar el periodo activo`.

- Muestra indicador de procesamiento y mensaje de error en pantalla.

### 3. Server Action transaccional

```ts
"use server"
// activarPeriodo(idperiodopago: string)
```

- Valida la sesión del usuario.
- Ejecuta `prisma.$transaction`:

  ```text
  UPDATE periodoPago SET abierto = false WHERE idperiodopago != seleccionado
  UPDATE periodoPago SET abierto = true  WHERE idperiodopago = seleccionado
  ```

- Verifica que el periodo exista antes de la transacción.
- Devuelve resultado tipado `{ ok: boolean }`; cualquier error revierte todo.
- Si la transacción falla, el periodo anterior queda intacto (`RISK-001`, `RISK-003`).

### 4. Sincronización de interfaz

- `router.refresh()` re-ejecuta los Server Components que dependen del periodo activo.
- Requisito `REQ-PERIODO-008`: si otro usuario cambió el periodo, el refresco trae el estado persistido más reciente.

## Decisiones de diseño

| ID | Decisión |
|---|---|
| `DES-001` | Usar una Server Action en lugar de `PUT /api/activar_periodo_pago` existente, porque la API actual no es transaccional y no valida autenticación. |
| `DES-002` | La ruta `Fijar periodo planillas` y su API se conservan sin cambios (fuera de alcance). |
| `DES-003` | Formato de fecha `DD/MM/YYYY` mediante utilidad existente `getFormateDate` con separador adaptado. |
| `DES-004` | Selector deshabilitado durante el proceso para evitar dobles envíos. |

## Riesgos del diseño

| ID | Riesgo | Tratamiento |
|---|---|---|
| `RISK-001` | Cero o varios periodos activos | Transacción única `updateMany` + `update`. |
| `RISK-003` | Fallo deja selección visual incorrecta | Reversión automática + restauración de estado + mensaje de error. |
| `RISK-006` | Server Action sin validación de sesión | Verificación de autenticación dentro de la acción. |

## Trazabilidad

| Requisito | Diseño |
|---|---|
| `REQ-PERIODO-001` | `InfoPeriodo.tsx` consulta con orden ascendente. |
| `REQ-PERIODO-002` | Formato de opción en `SelectorPeriodo.tsx`. |
| `REQ-PERIODO-003` | `periodoActivoId` como estado inicial. |
| `REQ-PERIODO-004` | Placeholder `Seleccione un periodo` sin activación automática. |
| `REQ-PERIODO-005` | Server Action transaccional `activarPeriodo`. |
| `REQ-PERIODO-006` | Reversión de transacción + restauración de estado + mensaje de error. |
| `REQ-PERIODO-007` | `router.refresh()` tras el éxito. |
| `REQ-PERIODO-008` | `router.refresh()` trae el estado persistido más reciente. |

## Preguntas abiertas

- **P1:** A — validar sesión dentro de la Server Action.
- **P2:** A — `router.refresh()` tras el éxito.
- **P3:** A — mantener `Fijar periodo planillas` sin cambios.

## Aprobación

- Aprobado por: Usuario
- Fecha: 2026-10-14
- Observaciones: Etapa de diseño aprobada con las opciones recomendadas.
