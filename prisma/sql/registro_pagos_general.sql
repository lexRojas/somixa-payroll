select 
    rp.idregistropagos ,
    date(rp.fecha) fecha,
    rp.horas_ordinarias ,
    rp.horas_extras,
    rp.idsiglaasistencia,
    rp.empleado_idempleado,
    rp.periodopago_idperiodopago, 
	c.tipo_pago, c.p_mes 
from RegistoPagos rp 
inner join Calendario c on date(rp.fecha ) = date(c.fecha)
where c.p_quincena = ?
order by date(rp.fecha)