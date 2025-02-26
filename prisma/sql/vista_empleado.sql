select 
    per.idpersona, 
    emp.idempleado, 
    emp.codigo_empleado , 
    per.nombre_completo, 
    p2.proyecto , 
    p.idpuesto , 
    p.descripcion,
    emp.fecha_ingreso
from planillas.Empleado emp 
inner join planillas.Persona per on emp.persona_idpersona = per.idpersona 
inner join planillas.Puesto p on emp.puesto_idpuesto = p.idpuesto  
inner join planillas.Proyecto p2 on emp.proyecto_presupuesto = p2.presupuesto 
where per.condicion ="Contratado"