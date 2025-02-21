SELECT 
	empleado_idempleado,
	nombre_completo,
	tipo_pago,
	Salario,
	horas_ord,
	horas_ext,
	horas_dobles,
	horas_triples,
	horas_feriado,
	CASE 
		WHEN b.tipo_pago='Hora' 
		THEN (b.horas_ord * b.salario) + 
		     (b.horas_ext * b.salario * 1.5) + 
		     (b.horas_dobles * b.salario * 2) +
		     (b.horas_triples * b.salario * 3) +
		     (b.horas_feriado * b.salario )
		WHEN b.tipo_pago='Mensual' 
		THEN b.salario 
	END as salario_bruto	
FROM (
	SELECT 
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
			WHERE (c.p_mes = 'M0225') and (rp.idsiglaasistencia = 'TRA')
			GROUP BY  rp.periodopago_idperiodopago, rp.empleado_idempleado, p.nombre_completo, em.unidad_pago, em.salario,em.tipo_jornada
		) AS a
	GROUP BY a.empleado_idempleado,	a.nombre_completo,	a.tipo_pago,a.salario) AS b
