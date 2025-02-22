SELECT 
	b.periodo,
	b.empleado_idempleado,
	b.nombre_completo,
	b.tipo_pago,
	b.Salario,
	ifnull(asistencias.TRA,0) TRA,
	ifnull(asistencias.AUS,0) AUS,
	ifnull(asistencias.DES,0) DES,
	ifnull(asistencias.FER,0) FER,
	ifnull(asistencias.VAC,0) VAC,
	b.horas_ord,
	b.horas_ext,
	b.horas_dobles,
	b.horas_triples,
	b.horas_feriado
FROM (
	SELECT 
		a.periodo,
		a.empleado_idempleado,
		a.nombre_completo,
		a.tipo_pago,
		a.salario,
	    ifnull(sum(CASE 
		          	  WHEN ((a.tipo_jornada = 1) or (a.tipo_jornada = 3)) THEN a.horas_ord
		              WHEN a.tipo_jornada = 2 THEN 
		                CASE 
		                    WHEN (a.horas_ord + a.horas_ext) > 48 
		                    THEN 48
		                    ELSE (a.horas_ord + a.horas_ext) 
		                END
		          END
	     ),0) as horas_ord,
	     ifnull(sum(CASE 
		          	  WHEN ((a.tipo_jornada = 1) or (a.tipo_jornada = 3)) THEN a.horas_ext
		              WHEN a.tipo_jornada = 2 THEN 
		                CASE 
		                    WHEN (a.horas_ord + a.horas_ext) > 48 
		                    THEN (a.horas_ord + a.horas_ext)-48
		                    ELSE 0
		                END
		          END
	    ),0) as horas_ext,
	    sum(a.horas_dobles) as horas_dobles,
	    sum(a.horas_triples) as horas_triples, 
	    sum(a.horas_feriado) as horas_feriado
	    FROM (
			SELECT 
				rp.periodopago_idperiodopago, 
			    rp.empleado_idempleado,  
			    p.nombre_completo, 
				em.tipo_jornada,		     
				c.p_mes as periodo,
			    CASE 
			        WHEN em.unidad_pago = 1 THEN 'Hora' 
			        ELSE 'Mensual' 
			    END AS tipo_pago, 
			    em.salario,
			    ifnull(sum(CASE WHEN c.tipo_pago ='POD' THEN rp.horas_ordinarias END),0) AS horas_ord,
			    ifnull(sum(CASE WHEN c.tipo_pago ='POD' THEN rp.horas_extras END),0) AS horas_ext,
			    ifnull(sum(CASE WHEN c.tipo_pago ='PDB' THEN rp.horas_ordinarias END),0) AS horas_dobles,
			    ifnull(sum(CASE WHEN c.tipo_pago ='PDB' THEN rp.horas_extras END),0) AS horas_triples,
			    ifnull(sum(CASE WHEN c.tipo_pago ='FPO' THEN 8	END),0)  AS horas_feriado
			FROM planillas.RegistoPagos rp 
			INNER JOIN planillas.Calendario c ON date(c.fecha) = date(rp.fecha)
			INNER JOIN planillas.Empleado em ON rp.empleado_idempleado  = em.idempleado
			INNER JOIN planillas.Persona p ON em.persona_idpersona  = p.idpersona 
			WHERE (c.p_quincena = ?) and (rp.idsiglaasistencia = 'TRA')
			GROUP BY  c.p_mes, rp.periodopago_idperiodopago, rp.empleado_idempleado, p.nombre_completo, em.unidad_pago, em.salario,em.tipo_jornada
		) AS a
	GROUP BY a.periodo,a.empleado_idempleado,	a.nombre_completo,	a.tipo_pago,a.salario
	) AS b
	LEFT JOIN (
					select 
						c.p_mes,
						rp.empleado_idempleado ,
						sum(CASE WHEN rp.idsiglaasistencia in ('TRA') THEN 1 ELSE 0 END) TRA,
						sum(CASE WHEN rp.idsiglaasistencia in ('ASP','ACP','ACC','ENF') THEN 1 ELSE 0 END) AUS, 
						sum(CASE WHEN rp.idsiglaasistencia in ('DES') THEN 1 ELSE 0 END) DES,
						sum(CASE WHEN rp.idsiglaasistencia in ('FER') THEN 1 ELSE 0 END) FER,
					    sum(CASE WHEN rp.idsiglaasistencia in ('VAC') THEN 1 ELSE 0 END) VAC
					from RegistoPagos rp 
					inner join Calendario c on date(rp.fecha) = date(c.fecha) 
					GROUP by c.p_mes ,rp.empleado_idempleado
				) asistencias on asistencias.p_mes  = b.periodo and asistencias.empleado_idempleado  = b.empleado_idempleado
