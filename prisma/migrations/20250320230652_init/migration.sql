-- CreateTable
CREATE TABLE `Asistencia` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `descripcion_larga` VARCHAR(191) NOT NULL,
    `sigla` VARCHAR(191) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Banco` (
    `idbanco` INTEGER NOT NULL AUTO_INCREMENT,
    `descripcion_corta` VARCHAR(191) NOT NULL,
    `descripcion_larga` VARCHAR(191) NOT NULL,
    `estado` BOOLEAN NOT NULL,

    PRIMARY KEY (`idbanco`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Calendario` (
    `idcalendario` INTEGER NOT NULL AUTO_INCREMENT,
    `fecha` VARCHAR(191) NOT NULL,
    `p_ano` VARCHAR(191) NOT NULL,
    `p_mes` VARCHAR(191) NOT NULL,
    `periodo_pago_planilla` VARCHAR(191) NOT NULL,
    `semana` VARCHAR(191) NOT NULL,
    `tipo_pago` VARCHAR(191) NOT NULL,
    `p_quincena` VARCHAR(191) NOT NULL DEFAULT '',

    PRIMARY KEY (`idcalendario`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `DeduccionesGenerales` (
    `iddeduccionesgenerales` INTEGER NOT NULL AUTO_INCREMENT,
    `aplicasobresalario` VARCHAR(191) NOT NULL,
    `clase` VARCHAR(191) NOT NULL,
    `criterio` VARCHAR(191) NOT NULL,
    `descripcion` VARCHAR(191) NOT NULL,
    `maximo` DOUBLE NOT NULL,
    `minimo` DOUBLE NOT NULL,
    `tipo` VARCHAR(191) NOT NULL,
    `valor` DOUBLE NOT NULL,

    PRIMARY KEY (`iddeduccionesgenerales`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `DiasSemana` (
    `id` INTEGER NOT NULL,
    `name` VARCHAR(191) NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `EstadoCivil` (
    `idestado_civil` INTEGER NOT NULL AUTO_INCREMENT,
    `descripcion_corta` VARCHAR(191) NOT NULL,
    `descripcion_larga` VARCHAR(191) NOT NULL,
    `estado` BOOLEAN NOT NULL,

    PRIMARY KEY (`idestado_civil`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `ExtremosLaborales` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `diascesantia` DOUBLE NOT NULL,
    `diaspreaviso` DOUBLE NOT NULL,
    `year_max` DOUBLE NOT NULL,
    `year_min` DOUBLE NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Identificacion` (
    `id_identificacion` INTEGER NOT NULL AUTO_INCREMENT,
    `estado` BOOLEAN NOT NULL,
    `tipo_identificacion` VARCHAR(191) NOT NULL,

    PRIMARY KEY (`id_identificacion`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Nacionalidad` (
    `id_nacionalidad` INTEGER NOT NULL AUTO_INCREMENT,
    `estado` BOOLEAN NOT NULL,
    `nacionalidad` VARCHAR(191) NOT NULL,
    `pais` VARCHAR(191) NOT NULL,

    PRIMARY KEY (`id_nacionalidad`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `PeriodoPago` (
    `idperiodopago` VARCHAR(191) NOT NULL,
    `abierto` BOOLEAN NOT NULL,
    `fechafinal` VARCHAR(191) NOT NULL,
    `fechainicio` VARCHAR(191) NOT NULL,

    PRIMARY KEY (`idperiodopago`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Poliza` (
    `numero_poliza` VARCHAR(191) NOT NULL,
    `institucion_emite` VARCHAR(191) NOT NULL,
    `descripcion` VARCHAR(191) NOT NULL,
    `estado` BOOLEAN NOT NULL,

    PRIMARY KEY (`numero_poliza`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Proyecto` (
    `presupuesto` INTEGER NOT NULL AUTO_INCREMENT,
    `proyecto` VARCHAR(191) NOT NULL,

    PRIMARY KEY (`presupuesto`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Puesto` (
    `idpuesto` INTEGER NOT NULL AUTO_INCREMENT,
    `descripcion` VARCHAR(191) NULL,
    `estado` BOOLEAN NOT NULL,

    PRIMARY KEY (`idpuesto`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Terminacion` (
    `idterminacion` INTEGER NOT NULL AUTO_INCREMENT,
    `descripcion_larga` VARCHAR(191) NOT NULL,
    `recomendado` BOOLEAN NOT NULL,
    `responsabilidad_patronal` BOOLEAN NOT NULL,

    PRIMARY KEY (`idterminacion`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `AccionPersonal` (
    `idaccionpersonal` INTEGER NOT NULL AUTO_INCREMENT,
    `activo` BOOLEAN NOT NULL,
    `aplicada` BOOLEAN NOT NULL,
    `codigo_empleado` VARCHAR(191) NOT NULL,
    `cuenta_bancaria` VARCHAR(191) NOT NULL,
    `desempeno` VARCHAR(191) NOT NULL,
    `fechacambio` VARCHAR(191) NOT NULL,
    `fecha_exclusion` VARCHAR(191) NOT NULL,
    `fecha_inclusion` VARCHAR(191) NOT NULL,
    `fecha_ingreso` VARCHAR(191) NOT NULL,
    `fecha_salida` VARCHAR(191) NOT NULL,
    `fecha_salida_esperada` VARCHAR(191) NOT NULL,
    `forma_de_pago` INTEGER NOT NULL,
    `funcion` VARCHAR(191) NOT NULL,
    `idempleado` INTEGER NOT NULL,
    `numero_transaccion` VARCHAR(191) NOT NULL,
    `observaciones` VARCHAR(191) NOT NULL,
    `salario` DOUBLE NOT NULL,
    `tipoaccionpersonal` VARCHAR(191) NOT NULL,
    `tipo_contrato` VARCHAR(191) NOT NULL,
    `banco_idbanco` INTEGER NOT NULL,
    `poliza_numero_poliza` VARCHAR(191) NOT NULL,
    `proyecto_presupuesto` INTEGER NOT NULL,
    `puesto_idpuesto` INTEGER NOT NULL,
    `tipo_jornada` INTEGER NOT NULL,

    INDEX `AccionPersonal_banco_idbanco_fkey`(`banco_idbanco`),
    INDEX `AccionPersonal_poliza_numero_poliza_fkey`(`poliza_numero_poliza`),
    INDEX `AccionPersonal_proyecto_presupuesto_fkey`(`proyecto_presupuesto`),
    INDEX `AccionPersonal_puesto_idpuesto_fkey`(`puesto_idpuesto`),
    PRIMARY KEY (`idaccionpersonal`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `DatosEmpresa` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `lugar` VARCHAR(191) NOT NULL,
    `personafirmacartas` VARCHAR(191) NOT NULL,
    `puestopersonafc` VARCHAR(191) NOT NULL,
    `calidades` VARCHAR(191) NOT NULL DEFAULT '',

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Persona` (
    `idpersona` INTEGER NOT NULL,
    `apellido1` VARCHAR(191) NOT NULL,
    `apellido2` VARCHAR(191) NOT NULL,
    `condicion` VARCHAR(191) NOT NULL,
    `direccion` VARCHAR(191) NULL,
    `genero` VARCHAR(191) NOT NULL,
    `nombre1` VARCHAR(191) NOT NULL,
    `nombre2` VARCHAR(191) NULL,
    `nombre_completo` VARCHAR(191) NOT NULL,
    `telefono` VARCHAR(191) NULL,
    `tipoasegurado` INTEGER NULL,
    `estado_civil_idestado_civil1` INTEGER NOT NULL,
    `nacionalidad_id_nacionalidad` INTEGER NOT NULL,
    `correo_electronico` VARCHAR(191) NULL,

    INDEX `Persona_estado_civil_idestado_civil1_fkey`(`estado_civil_idestado_civil1`),
    INDEX `Persona_nacionalidad_id_nacionalidad_fkey`(`nacionalidad_id_nacionalidad`),
    PRIMARY KEY (`idpersona`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Empleado` (
    `idempleado` INTEGER NOT NULL AUTO_INCREMENT,
    `activo` BOOLEAN NOT NULL,
    `codigo_empleado` VARCHAR(191) NOT NULL,
    `cuenta_bancaria` VARCHAR(191) NOT NULL,
    `desempeno` VARCHAR(191) NOT NULL,
    `fecha_exclusion` VARCHAR(191) NULL,
    `fecha_inclusion` VARCHAR(191) NULL,
    `fecha_ingreso` VARCHAR(191) NOT NULL,
    `fecha_salida` VARCHAR(191) NULL,
    `fecha_salida_esperada` VARCHAR(191) NOT NULL,
    `forma_de_pago` INTEGER NOT NULL,
    `funcion` VARCHAR(191) NULL,
    `numero_transaccion` VARCHAR(191) NULL,
    `salario` DOUBLE NOT NULL,
    `tipo_contrato` VARCHAR(191) NOT NULL,
    `banco_idbanco` INTEGER NOT NULL,
    `persona_idpersona` INTEGER NOT NULL,
    `poliza_numero_poliza` VARCHAR(191) NOT NULL,
    `proyecto_presupuesto` INTEGER NOT NULL,
    `puesto_idpuesto` INTEGER NOT NULL,
    `terminacion_idterminacion` INTEGER NULL,
    `unidad_pago` INTEGER NOT NULL,
    `tipo_jornada` INTEGER NOT NULL,

    INDEX `Empleado_banco_idbanco_fkey`(`banco_idbanco`),
    INDEX `Empleado_persona_idpersona_fkey`(`persona_idpersona`),
    INDEX `Empleado_poliza_numero_poliza_fkey`(`poliza_numero_poliza`),
    INDEX `Empleado_proyecto_presupuesto_fkey`(`proyecto_presupuesto`),
    INDEX `Empleado_puesto_idpuesto_fkey`(`puesto_idpuesto`),
    INDEX `Empleado_terminacion_idterminacion_fkey`(`terminacion_idterminacion`),
    PRIMARY KEY (`idempleado`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `LibroSalarios` (
    `idlibrosalarios` INTEGER NOT NULL AUTO_INCREMENT,
    `horas_dobles` DOUBLE NOT NULL,
    `horas_extras` DOUBLE NOT NULL,
    `horas_feriadosnobl` DOUBLE NOT NULL,
    `horas_feriadosobl` DOUBLE NOT NULL,
    `horas_ordinarias` DOUBLE NOT NULL,
    `horas_triples` DOUBLE NOT NULL,
    `monto_deducciones_asignadas` DOUBLE NOT NULL,
    `monto_deducciones_ley` DOUBLE NOT NULL,
    `monto_deducciones_prestamos` DOUBLE NOT NULL,
    `monto_dobles` DOUBLE NOT NULL,
    `monto_extras` DOUBLE NOT NULL,
    `monto_feriadonobl` DOUBLE NOT NULL,
    `monto_feriadosobl` DOUBLE NOT NULL,
    `monto_ordinario` DOUBLE NOT NULL,
    `monto_salario_bruto` DOUBLE NOT NULL,
    `monto_salario_neto` DOUBLE NOT NULL,
    `monto_triple` DOUBLE NOT NULL,
    `empleado_idempleado` INTEGER NOT NULL,
    `periodopago_idperiodopago` VARCHAR(191) NOT NULL,
    `dias_AUS` INTEGER NOT NULL DEFAULT 0,
    `dias_DES` INTEGER NOT NULL DEFAULT 0,
    `dias_FER` INTEGER NOT NULL DEFAULT 0,
    `dias_TRA` INTEGER NOT NULL DEFAULT 0,
    `dias_VAC` INTEGER NOT NULL DEFAULT 0,

    INDEX `LibroSalarios_empleado_idempleado_fkey`(`empleado_idempleado`),
    PRIMARY KEY (`idlibrosalarios`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `LibroDeducciones` (
    `idlibrodeducciones` INTEGER NOT NULL AUTO_INCREMENT,
    `descripcion` VARCHAR(200) NOT NULL,
    `montoaplicado` DOUBLE NOT NULL,
    `empleado_idempleado` INTEGER NOT NULL,
    `periodopago_idperiodopago` VARCHAR(8) NOT NULL,
    `librosalarios_idlibrosalarios` INTEGER NOT NULL,
    `librosalariosCCSS_idlibrosalariosCCSS` INTEGER NULL,

    INDEX `LibroDeducciones_empleado_idempleado_fkey`(`empleado_idempleado`),
    INDEX `LibroDeducciones_librosalarios_idlibrosalarios_fkey`(`librosalarios_idlibrosalarios`),
    PRIMARY KEY (`idlibrodeducciones`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Usuario` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `nombre` VARCHAR(191) NOT NULL,
    `login` VARCHAR(191) NOT NULL,
    `password` VARCHAR(191) NOT NULL,
    `perfil` VARCHAR(191) NOT NULL,
    `activo` BOOLEAN NOT NULL DEFAULT true,

    UNIQUE INDEX `Usuario_login_key`(`login`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `ConsecutivoEmpleado` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `codigo` INTEGER NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `RegistoPagos` (
    `idregistropagos` INTEGER NOT NULL AUTO_INCREMENT,
    `fecha` VARCHAR(191) NOT NULL,
    `hora_final` VARCHAR(5) NOT NULL,
    `hora_inicio` VARCHAR(5) NOT NULL,
    `horas_extras` DOUBLE NOT NULL,
    `horas_ordinarias` DOUBLE NOT NULL,
    `idsiglaasistencia` VARCHAR(3) NOT NULL,
    `tipo_pago` VARCHAR(3) NULL,
    `empleado_idempleado` INTEGER NOT NULL,
    `periodopago_idperiodopago` VARCHAR(8) NOT NULL,
    `horas_almuerzo` INTEGER NOT NULL DEFAULT 1,

    PRIMARY KEY (`idregistropagos`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `DeduccionesParticulares` (
    `iddeduccionesparticulares` INTEGER NOT NULL AUTO_INCREMENT,
    `monto` DOUBLE NOT NULL,
    `descripcion` VARCHAR(191) NOT NULL,
    `empleado_idempleado` INTEGER NOT NULL,
    `periodopago_idperiodopago` VARCHAR(191) NOT NULL,
    `fecha` VARCHAR(191) NULL,

    INDEX `DeduccionesParticulares_empleado_idempleado_fkey`(`empleado_idempleado`),
    PRIMARY KEY (`iddeduccionesparticulares`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `LibroSalariosCCSS` (
    `horas_dobles` DOUBLE NOT NULL,
    `horas_extras` DOUBLE NOT NULL,
    `horas_feriadosnobl` DOUBLE NOT NULL,
    `horas_feriadosobl` DOUBLE NOT NULL,
    `horas_ordinarias` DOUBLE NOT NULL,
    `horas_triples` DOUBLE NOT NULL,
    `monto_deducciones_asignadas` DOUBLE NOT NULL,
    `monto_deducciones_ley` DOUBLE NOT NULL,
    `monto_deducciones_prestamos` DOUBLE NOT NULL,
    `monto_dobles` DOUBLE NOT NULL,
    `monto_extras` DOUBLE NOT NULL,
    `monto_feriadonobl` DOUBLE NOT NULL,
    `monto_feriadosobl` DOUBLE NOT NULL,
    `monto_ordinario` DOUBLE NOT NULL,
    `monto_salario_bruto` DOUBLE NOT NULL,
    `monto_salario_neto` DOUBLE NOT NULL,
    `monto_triple` DOUBLE NOT NULL,
    `empleado_idempleado` INTEGER NOT NULL,
    `periodopago_idperiodopago` VARCHAR(191) NOT NULL,
    `dias_AUS` INTEGER NOT NULL DEFAULT 0,
    `dias_DES` INTEGER NOT NULL DEFAULT 0,
    `dias_FER` INTEGER NOT NULL DEFAULT 0,
    `dias_TRA` INTEGER NOT NULL DEFAULT 0,
    `dias_VAC` INTEGER NOT NULL DEFAULT 0,
    `idlibrosalariosCCSS` INTEGER NOT NULL AUTO_INCREMENT,

    INDEX `LibroSalariosCCSS_empleado_idempleado_fkey`(`empleado_idempleado`),
    PRIMARY KEY (`idlibrosalariosCCSS`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `TablaNueva` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(191) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `AccionPersonal` ADD CONSTRAINT `AccionPersonal_banco_idbanco_fkey` FOREIGN KEY (`banco_idbanco`) REFERENCES `Banco`(`idbanco`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `AccionPersonal` ADD CONSTRAINT `AccionPersonal_poliza_numero_poliza_fkey` FOREIGN KEY (`poliza_numero_poliza`) REFERENCES `Poliza`(`numero_poliza`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `AccionPersonal` ADD CONSTRAINT `AccionPersonal_proyecto_presupuesto_fkey` FOREIGN KEY (`proyecto_presupuesto`) REFERENCES `Proyecto`(`presupuesto`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `AccionPersonal` ADD CONSTRAINT `AccionPersonal_puesto_idpuesto_fkey` FOREIGN KEY (`puesto_idpuesto`) REFERENCES `Puesto`(`idpuesto`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Persona` ADD CONSTRAINT `Persona_estado_civil_idestado_civil1_fkey` FOREIGN KEY (`estado_civil_idestado_civil1`) REFERENCES `EstadoCivil`(`idestado_civil`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Persona` ADD CONSTRAINT `Persona_nacionalidad_id_nacionalidad_fkey` FOREIGN KEY (`nacionalidad_id_nacionalidad`) REFERENCES `Nacionalidad`(`id_nacionalidad`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Empleado` ADD CONSTRAINT `Empleado_banco_idbanco_fkey` FOREIGN KEY (`banco_idbanco`) REFERENCES `Banco`(`idbanco`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Empleado` ADD CONSTRAINT `Empleado_persona_idpersona_fkey` FOREIGN KEY (`persona_idpersona`) REFERENCES `Persona`(`idpersona`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Empleado` ADD CONSTRAINT `Empleado_poliza_numero_poliza_fkey` FOREIGN KEY (`poliza_numero_poliza`) REFERENCES `Poliza`(`numero_poliza`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Empleado` ADD CONSTRAINT `Empleado_proyecto_presupuesto_fkey` FOREIGN KEY (`proyecto_presupuesto`) REFERENCES `Proyecto`(`presupuesto`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Empleado` ADD CONSTRAINT `Empleado_puesto_idpuesto_fkey` FOREIGN KEY (`puesto_idpuesto`) REFERENCES `Puesto`(`idpuesto`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Empleado` ADD CONSTRAINT `Empleado_terminacion_idterminacion_fkey` FOREIGN KEY (`terminacion_idterminacion`) REFERENCES `Terminacion`(`idterminacion`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `LibroSalarios` ADD CONSTRAINT `LibroSalarios_empleado_idempleado_fkey` FOREIGN KEY (`empleado_idempleado`) REFERENCES `Empleado`(`idempleado`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `LibroDeducciones` ADD CONSTRAINT `LibroDeducciones_empleado_idempleado_fkey` FOREIGN KEY (`empleado_idempleado`) REFERENCES `Empleado`(`idempleado`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `LibroDeducciones` ADD CONSTRAINT `LibroDeducciones_librosalarios_idlibrosalarios_fkey` FOREIGN KEY (`librosalarios_idlibrosalarios`) REFERENCES `LibroSalarios`(`idlibrosalarios`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `DeduccionesParticulares` ADD CONSTRAINT `DeduccionesParticulares_empleado_idempleado_fkey` FOREIGN KEY (`empleado_idempleado`) REFERENCES `Empleado`(`idempleado`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `LibroSalariosCCSS` ADD CONSTRAINT `LibroSalariosCCSS_empleado_idempleado_fkey` FOREIGN KEY (`empleado_idempleado`) REFERENCES `Empleado`(`idempleado`) ON DELETE RESTRICT ON UPDATE CASCADE;
