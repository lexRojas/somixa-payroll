# Constitución SDD

## 1. Especificar antes de implementar

Todo cambio funcional o transversal debe contar con una especificación aprobada
antes de modificar código. Las correcciones triviales pueden usar una
especificación reducida, pero deben conservar objetivo, requisito, tarea y
criterio de aceptación.

## 2. Requisitos verificables mediante EARS

Cada requisito debe usar un patrón EARS, expresar una obligación y poder
comprobarse objetivamente. Los términos subjetivos requieren métricas o límites
observables.

## 3. Aprobación humana por etapas

El agente debe presentar cada etapa completa, incluyendo sus acciones previstas
y preguntas abiertas numeradas, y esperar una única aprobación explícita. La
aprobación autoriza guardar esa etapa y preparar la siguiente sin pedir permiso
por cada lectura o edición no destructiva incluida. No autoriza aprobar la
etapa siguiente, ampliar el alcance, implementar, ejecutar cambios de datos ni
desplegar.

## 4. Trazabilidad completa

Cada requisito debe relacionarse con las decisiones de diseño, tareas, cambios
de implementación y criterios de aceptación que lo satisfacen.

## 5. Cambios mínimos

La solución debe limitarse al alcance aprobado. Las refactorizaciones y mejoras
adyacentes requieren justificación y aprobación independiente.

## 6. Seguridad y privacidad por diseño

Las especificaciones y ejemplos deben usar datos ficticios. Nunca deben incluir
secretos o información personal real. Autenticación, autorización, validación y
exposición de datos deben analizarse cuando corresponda.

## 7. Compatibilidad arquitectónica

Las soluciones deben respetar Next.js, TypeScript estricto, Prisma y las
convenciones existentes. Toda desviación debe explicar alternativas, impacto y
plan de migración.

## 8. Validación basada en evidencia

Un requisito solo puede marcarse como aceptado cuando exista evidencia
registrada. No ejecutar una validación debe declararse como riesgo pendiente.

## 9. Supuestos y decisiones explícitos

Los supuestos, restricciones, decisiones y preguntas abiertas deben quedar en
la especificación o el diseño. No se deben resolver ambigüedades de negocio por
inferencia silenciosa.

## 10. Excepciones controladas

Toda excepción a esta constitución debe documentar motivo, alcance, riesgo,
duración y aprobación. Una excepción no establece automáticamente un nuevo
precedente.
