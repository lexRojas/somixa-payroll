select 
	lsc.periodopago_idperiodopago ,
	e.codigo_empleado,
	p.idpersona as cedula,	
	p.nombre_completo,
	e.fecha_ingreso,
	e.fecha_salida,
	e.salario, 
	case when e.forma_de_pago=1 then 'Semanal' else 'Mensual' end forma_pago,
	case when e.unidad_pago = 1 then 'Hora' else 'Mensual' end unidad_pago,
	p2.idpuesto,
	p2.descripcion,
	lsc.dias_TRA,
	lsc.dias_AUS,
	lsc.horas_ordinarias,
	lsc.horas_extras,
	lsc.horas_dobles,
	lsc.horas_triples ,
	lsc.horas_feriadosobl,
	lsc.monto_salario_bruto 
from LibroSalariosCCSS lsc
inner join Empleado e on lsc.empleado_idempleado = e.idempleado
inner join Persona p on p.idpersona = e.persona_idpersona
inner join Puesto p2 on p2.idpuesto  = e.puesto_idpuesto
where lsc.periodopago_idperiodopago = ?
