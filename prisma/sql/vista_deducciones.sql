select 
    per.idpersona,
    emp.idempleado,
    emp.codigo_empleado,
    per.nombre_completo,
    dp.iddeduccionesparticulares,
    dp.descripcion,
    dp.monto,
    dp.periodopago_idperiodopago
from planillas.Empleado emp 
inner join planillas.Persona per on emp.persona_idpersona = per.idpersona   
inner join planillas.DeduccionesParticulares dp  on emp.idempleado = dp.empleado_idempleado 
where per.condicion ="Contratado" and dp.periodopago_idperiodopago LIKE ?
