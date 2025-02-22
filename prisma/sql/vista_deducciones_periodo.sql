select 
	dp.empleado_idempleado,
	sum(dp.monto) as monto_deduccion
from DeduccionesParticulares dp 
where date(dp.fecha) in (select c.fecha from Calendario c WHERE  c.p_quincena = ? )
group by dp.empleado_idempleado 
