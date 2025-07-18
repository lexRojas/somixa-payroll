select
    p.idpersona AS idpersona,
    p.nombre_completo AS nombre_completo,
    e.idempleado AS idempleado,
    e.codigo_empleado AS codigo_empleado,
    e.fecha_ingreso AS fecha_ingreso,
    e.fecha_salida AS fecha_salida,
    e.salario AS salario,
    e.forma_de_pago AS forma_de_pago,
    (case e.forma_de_pago when 1 then 'Semanal'else 'Mensual' end) AS forma_pago,
    (case e.unidad_pago when 1 then 'Hora'else 'Monto Mensual' end) AS unidad_pago,
    (case e.tipo_jornada when 1 then 'Ordinaria'  when 2 then 'Acumulativa'  else 'Parcial-Ord' end) AS tipo_jornada,
    p2.descripcion as puesto
from
    planillas.Persona p
inner join planillas.Empleado e on p.idpersona = e.persona_idpersona
inner join planillas.Puesto p2 on e.puesto_idpuesto = p2.idpuesto
where e.codigo_empleado = ?