# Aceptación: 001 Actualizar identidad SOMIXA 2.0

## Metadatos

- Estado: En validación
- Especificación: `specification.md`
- Diseño: `design.md`
- Tareas: `tasks.md`
- Fecha: 2026-10-14

## Criterios de aceptación

### AC-001: Mostrar el brand principal

- Requisitos: `REQ-BRAND-001`
- Prioridad: Obligatorio
- Estado: Bloqueado

#### Escenario

```gherkin
Dado que un usuario visualiza una ruta con la barra de navegación principal
Cuando la interfaz termina de renderizarse
Entonces el texto junto al logotipo debe ser exactamente "Planillas SOMIXA V2.0"
```

#### Evidencia prevista

- Método de validación: Inspección estática y visual.
- Procedimiento: Revisar `src/components/menu.tsx` y observar el menú.
- Resultado obtenido: El código contiene exactamente `Planillas SOMIXA V2.0` y
  la diferencia confirma que no cambió la estructura del menú. La inspección
  visual quedó bloqueada porque la ruta principal redirige a login sin una
  sesión autenticada.
- Evidencia adjunta: Búsqueda estática y `git diff` dirigido.

### AC-002: Mostrar el título del grupo principal

- Requisitos: `REQ-BRAND-002`
- Prioridad: Obligatorio
- Estado: Bloqueado

#### Escenario

```gherkin
Dado que un usuario accede a una ruta del grupo principal
Cuando el documento termina de cargarse
Entonces la pestaña debe mostrar exactamente "SOMIXA 2.0"
```

#### Evidencia prevista

- Método de validación: Inspección de metadatos y navegador.
- Procedimiento: Revisar el layout principal y observar el título del documento.
- Resultado obtenido: El layout principal contiene exactamente `SOMIXA 2.0`.
  La comprobación visual de `/` quedó bloqueada por la redirección a `/login`.
- Evidencia adjunta: Inspección estática del layout principal.

### AC-003: Mostrar el título en las rutas públicas

- Requisitos: `REQ-BRAND-002`
- Prioridad: Obligatorio
- Estado: Aprobado

#### Escenario

```gherkin
Dado que un usuario accede a login, registro o cierre de sesión
Cuando cada documento termina de cargarse
Entonces cada pestaña debe mostrar exactamente "SOMIXA 2.0"
```

#### Evidencia prevista

- Método de validación: Inspección de metadatos y navegador.
- Procedimiento: Verificar `/login`, `/enroll` y `/close`.
- Resultado obtenido: `/login`, `/enroll` y `/close` mostraron exactamente
  `SOMIXA 2.0` como título del documento.
- Evidencia adjunta: Navegación en navegador local sobre las tres rutas.

### AC-004: Mantener el alcance aprobado

- Requisitos: `REQ-BRAND-001`, `REQ-BRAND-002`
- Prioridad: Obligatorio
- Estado: Aprobado

#### Escenario

```gherkin
Dado el cambio implementado
Cuando se revisen las diferencias del repositorio
Entonces solamente deben existir los cinco cambios de texto aprobados
Y el footer, logotipo, correos, reportes y boletas deben permanecer sin cambios
```

#### Evidencia prevista

- Método de validación: Búsqueda estática y revisión de diferencias.
- Procedimiento: Buscar textos y revisar `git diff` de los archivos objetivo.
- Resultado obtenido: La búsqueda encontró los cinco valores nuevos, no
  encontró los valores anteriores en los objetivos y la diferencia contiene
  únicamente los cinco reemplazos aprobados.
- Evidencia adjunta: Resultados de búsqueda y `git diff` dirigido.

## Validaciones técnicas previstas

1. Consultar la documentación local de Next.js 16 sobre metadatos.
2. Buscar los valores anteriores y nuevos en los archivos objetivo.
3. Revisar las diferencias de los cinco archivos.
4. Ejecutar `pnpm exec tsc --noEmit`.
5. Verificar visualmente las rutas principal, `/login`, `/enroll` y `/close`.

`pnpm build` queda excluido porque actualmente ejecuta
`prisma generate --sql` y existe un problema de esquema/Typed SQL ajeno a esta
especificación.

## Resumen

| Requisito | Criterios | Resultado | Evidencia |
|---|---|---|---|
| `REQ-BRAND-001` | `AC-001`, `AC-004` | Parcial | Estática aprobada; visual autenticada pendiente. |
| `REQ-BRAND-002` | `AC-002`, `AC-003`, `AC-004` | Parcial | Rutas públicas aprobadas; ruta principal visual pendiente. |

## Desviaciones y riesgos pendientes

- La compilación completa no forma parte del plan debido a un bloqueo de
  Prisma ajeno al cambio.
- `pnpm exec tsc --noEmit` falla por el error preexistente
  `doc/page-template.tsx(50,43): Cannot find name 'Vista_Empleados'`, fuera del
  alcance de esta especificación.
- La comprobación visual del grupo principal requiere una sesión autenticada;
  no se usaron ni solicitaron credenciales.

## Decisión final

- Resultado: Pendiente
- Aprobado por: Pendiente
- Fecha: Pendiente
- Observaciones: `AC-003` y `AC-004` fueron aprobados. `AC-001` y `AC-002`
  conservan evidencia estática satisfactoria, pero requieren comprobación
  visual con una sesión autenticada antes de la aceptación final.
