# Guía EARS

EARS (Easy Approach to Requirements Syntax) proporciona patrones simples para
redactar requisitos claros, atómicos y verificables.

## Componentes

Un requisito puede contener:

```text
Mientras <estado>, cuando <evento>, si <condición no deseada>,
el sistema deberá <respuesta verificable>.
```

Solo se incluyen las partes necesarias. No se deben forzar todas en cada
requisito.

## Patrones

### Ubicuo

Aplica siempre.

```text
El sistema deberá <respuesta>.
```

Ejemplo:

```text
El sistema deberá registrar la fecha y el usuario responsable de cada cierre
de periodo de pago.
```

### Dirigido por evento

La respuesta ocurre después de un evento.

```text
Cuando <evento>, el sistema deberá <respuesta>.
```

Ejemplo:

```text
Cuando un usuario confirme el cierre de un periodo, el sistema deberá impedir
nuevos registros de pago asociados con ese periodo.
```

### Dirigido por estado

La obligación aplica mientras el sistema permanece en un estado.

```text
Mientras <estado>, el sistema deberá <respuesta>.
```

Ejemplo:

```text
Mientras un periodo de pago esté cerrado, el sistema deberá mostrar sus
registros en modo de solo lectura.
```

### Comportamiento no deseado

Define la respuesta ante una condición excepcional o inválida.

```text
Si <condición no deseada>, el sistema deberá <respuesta>.
```

Ejemplo:

```text
Si un usuario intenta registrar una persona con una identificación existente,
el sistema deberá rechazar la operación e indicar que la identificación está
duplicada.
```

### Función opcional

Aplica solo cuando una función o configuración está habilitada.

```text
Cuando <función esté habilitada>, el sistema deberá <respuesta>.
```

Ejemplo:

```text
Cuando el envío de boletas por correo esté habilitado, el sistema deberá
registrar el resultado de cada envío.
```

### Combinado

Combina únicamente los elementos necesarios y conserva este orden:

```text
Mientras <estado>, cuando <evento>, si <condición>, el sistema deberá
<respuesta>.
```

Ejemplo:

```text
Mientras un periodo esté abierto, cuando un usuario autorizado confirme una
deducción válida, el sistema deberá asociarla con el empleado y el periodo
seleccionados.
```

## Formato del requisito

```markdown
### REQ-PAY-001: Cerrar un periodo

- Patrón EARS: Dirigido por evento
- Prioridad: Obligatorio
- Requisito: Cuando un usuario autorizado confirme el cierre de un periodo, el
  sistema deberá cambiar el periodo al estado cerrado.
- Justificación: Evitar modificaciones posteriores al cálculo aprobado.
- Criterios relacionados: `AC-001`, `AC-002`
```

## Reglas de calidad

- Un requisito contiene una sola obligación principal.
- La respuesta usa "deberá" y describe un resultado observable.
- El requisito expresa qué necesita el sistema, no cómo programarlo.
- Eventos, estados y condiciones deben ser concretos.
- Cantidades y tiempos deben incluir unidad y límite.
- Los pronombres deben tener un referente inequívoco.
- Excepciones y errores deben tener requisitos explícitos.

## Términos ambiguos

Evita estas expresiones sin una métrica:

- rápido;
- fácil;
- adecuado;
- eficiente;
- amigable;
- intuitivo;
- suficiente;
- cuando sea posible.

En lugar de:

```text
El sistema deberá responder rápidamente.
```

Usa una condición medible:

```text
Cuando un usuario consulte un periodo con hasta 500 registros, el sistema
deberá mostrar el resultado en un máximo de 2 segundos, medido en el entorno de
pruebas acordado.
```

## Lista de comprobación

- [ ] ¿Tiene identificador único?
- [ ] ¿Usa el patrón EARS apropiado?
- [ ] ¿Expresa una sola obligación?
- [ ] ¿La respuesta es observable y verificable?
- [ ] ¿Evita ambigüedad y lenguaje subjetivo?
- [ ] ¿Evita detalles de implementación innecesarios?
- [ ] ¿Tiene prioridad y justificación?
- [ ] ¿Está relacionado con criterios de aceptación?
