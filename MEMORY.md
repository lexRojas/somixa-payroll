# Memoria estable del proyecto

## Identidad

- Nombre del paquete: `somixa-planilla`.
- Dominio: administración de planillas y recursos humanos.
- Idioma funcional predominante: español.
- Rama observada durante el análisis inicial: `master`.

## Plataforma

- Next.js 16 con App Router.
- React 19.
- TypeScript con `strict: true`.
- Prisma 6 con proveedor MySQL y Typed SQL.
- Tailwind CSS 3.
- pnpm y archivo `pnpm-lock.yaml`.

## Arquitectura observada

- `src/app/`: páginas, layouts y Route Handlers bajo `src/app/api`.
- `src/components/`: componentes reutilizables.
- `src/controller/`: funciones cliente que consumen endpoints mediante `fetch`.
- `src/modelos/`: modelos y tipos del dominio.
- `src/scripts/`: correo, reportes, PDF y utilidades.
- `prisma/schema.prisma`: modelo de datos.
- `prisma/migrations/`: historial de migraciones.
- `prisma/sql/`: consultas y vistas SQL.

La implementación observada utiliza principalmente Route Handlers. Coexisten
Server Actions internos en `src/app/lib/actions/` (por ejemplo
`periodoPago.ts` y `liquidacion.ts`); cualquier migración adicional debe
planificarse con su propia especificación.

El acceso a Prisma se centraliza en `src/app/lib/prisma.ts`: reutiliza un
singleton mediante `globalThis` durante las recargas de desarrollo y mantiene
una instancia por proceso o contexto de servidor en producción. Los
consumidores no deben construir clientes locales ni ejecutar `$disconnect()`
al finalizar solicitudes individuales.

## Decisiones vigentes

- Usar desarrollo dirigido por especificaciones (SDD) neutral y liviano.
- Redactar todos los requisitos con la sintaxis EARS.
- Mantener cambios activos en `specs/active/` y cambios concluidos en
  `specs/archive/`.
- Mantener skills del proyecto en `.opencode/skills/`.
- Tratar una solicitud directa del usuario como autorización suficiente y no
  pedir confirmaciones redundantes para acciones no destructivas.
- Usar aprobación humana por etapa únicamente durante la creación,
  implementación, pruebas y aceptación de especificaciones, agrupando las
  preguntas numeradas.
- Iniciar especificaciones nuevas con `/new-spec` y avanzar en orden desde el
  plan hasta la preparación para implementación y pruebas.
- Considerar una futura migración incremental hacia Server Actions mediante su
  propia especificación; no asumir que todos los endpoints deben eliminarse.

## Riesgos y deuda conocidos

- El `README.md` conserva contenido genérico de `create-next-app`.
- No se identificó una suite de pruebas automatizadas.
- El script `lint` usa `next lint`; se debe validar su compatibilidad con
  Next.js 16.
- El proxy JWT excluye las rutas `/api`; la protección de cada endpoint debe
  revisarse antes de asumir que las APIs están autenticadas. `POST /api/carbone`
  verifica la sesión de forma independiente desde la spec 003 (401 sin cookie).
- `pnpm build` está bloqueado por un problema preexistente de Prisma/Typed SQL;
  la validación de compilación efectiva es `pnpm exec tsc --noEmit`.

## Comandos declarados

```bash
pnpm dev
pnpm build
pnpm start
pnpm lint
```

`pnpm build` incluye generación de Prisma antes de compilar Next.js.

## Reglas de mantenimiento

- Este archivo contiene contexto duradero, no tareas temporales ni historial de
  conversaciones.
- No almacenar secretos, valores de `.env` ni datos personales.
- Actualizar únicamente cuando cambien la arquitectura, las decisiones
  vigentes, las restricciones o los riesgos estables.
- Toda afirmación nueva debe basarse en evidencia del repositorio o en una
  decisión explícita del usuario.
