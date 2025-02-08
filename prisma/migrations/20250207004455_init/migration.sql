-- CreateTable
CREATE TABLE `Asistencia` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `descripcion_larga` VARCHAR(191) NULL,
    `sigla` VARCHAR(191) NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Banco` (
    `idbanco` INTEGER NOT NULL AUTO_INCREMENT,
    `descripcion_corta` VARCHAR(191) NULL,
    `descripcion_larga` VARCHAR(191) NULL,
    `estado` BOOLEAN NOT NULL,

    PRIMARY KEY (`idbanco`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Calendario` (
    `idcalendario` INTEGER NOT NULL AUTO_INCREMENT,
    `fecha` DATETIME(3) NULL,
    `p_ano` VARCHAR(191) NULL,
    `p_mes` VARCHAR(191) NULL,
    `periodo_pago_ins` VARCHAR(191) NULL,
    `periodo_pago_planilla` VARCHAR(191) NULL,
    `semana` VARCHAR(191) NULL,
    `tipo_pago` VARCHAR(191) NULL,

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
    `descripcion_corta` VARCHAR(191) NULL,
    `descripcion_larga` VARCHAR(191) NULL,
    `estado` BOOLEAN NOT NULL,

    PRIMARY KEY (`idestado_civil`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `ExtremosLaborales` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `diascesantia` DOUBLE NOT NULL,
    `diaspreaviso` DOUBLE NOT NULL,
    `rangotiempo` VARCHAR(191) NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Identificacion` (
    `id_identificacion` INTEGER NOT NULL AUTO_INCREMENT,
    `estado` BOOLEAN NULL,
    `tipo_identificacion` VARCHAR(191) NULL,

    PRIMARY KEY (`id_identificacion`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Nacionalidad` (
    `id_nacionalidad` INTEGER NOT NULL AUTO_INCREMENT,
    `estado` BOOLEAN NULL,
    `nacionalidad` VARCHAR(191) NULL,
    `pais` VARCHAR(191) NULL,

    PRIMARY KEY (`id_nacionalidad`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `PeriodoPago` (
    `idperiodopago` VARCHAR(191) NOT NULL,
    `abierto` BOOLEAN NOT NULL,
    `fechafinal` DATETIME(3) NULL,
    `fechainicio` DATETIME(3) NULL,

    PRIMARY KEY (`idperiodopago`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Poliza` (
    `numero_poliza` VARCHAR(191) NOT NULL,
    `institucion_emite` VARCHAR(191) NULL,
    `descripcion` VARCHAR(191) NULL,
    `estado` BOOLEAN NOT NULL,

    PRIMARY KEY (`numero_poliza`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Proyecto` (
    `presupuesto` INTEGER NOT NULL AUTO_INCREMENT,
    `proyecto` VARCHAR(191) NULL,

    PRIMARY KEY (`presupuesto`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Puesto` (
    `idpuesto` INTEGER NOT NULL AUTO_INCREMENT,
    `descripcion` VARCHAR(191) NULL,
    `estado` BOOLEAN NULL,

    PRIMARY KEY (`idpuesto`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Terminacion` (
    `idterminacion` INTEGER NOT NULL AUTO_INCREMENT,
    `descripcion_larga` VARCHAR(191) NULL,
    `recomendado` BOOLEAN NOT NULL,
    `responsabilidad_patronal` BOOLEAN NOT NULL,

    PRIMARY KEY (`idterminacion`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `AccionPersonal` (
    `idaccionpersonal` INTEGER NOT NULL AUTO_INCREMENT,
    `activo` BOOLEAN NOT NULL,
    `aplicada` BOOLEAN NOT NULL,
    `codigo_empleado` VARCHAR(191) NULL,
    `cuenta_bancaria` VARCHAR(191) NULL,
    `desempeno` VARCHAR(191) NULL,
    `fechacambio` DATETIME(3) NULL,
    `fecha_exclusion` DATETIME(3) NULL,
    `fecha_inclusion` DATETIME(3) NULL,
    `fecha_ingreso` DATETIME(3) NULL,
    `fecha_salida` DATETIME(3) NULL,
    `fecha_salida_esperada` DATETIME(3) NULL,
    `forma_de_pago` INTEGER NULL,
    `funcion` VARCHAR(191) NULL,
    `idempleado` INTEGER NOT NULL,
    `numero_transaccion` VARCHAR(191) NULL,
    `observaciones` VARCHAR(191) NULL,
    `salario` DOUBLE NOT NULL,
    `tipoaccionpersonal` VARCHAR(191) NULL,
    `tipo_contrato` VARCHAR(191) NULL,
    `tipo_cuenta` INTEGER NULL,
    `banco_idbanco` INTEGER NULL,
    `poliza_numero_poliza` VARCHAR(191) NULL,
    `proyecto_presupuesto` INTEGER NULL,
    `puesto_idpuesto` INTEGER NULL,

    PRIMARY KEY (`idaccionpersonal`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `DatosEmpresa` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `lugar` VARCHAR(191) NULL,
    `personafirmacartas` VARCHAR(191) NULL,
    `puestopersonafc` VARCHAR(191) NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Persona` (
    `idpersona` INTEGER NOT NULL,
    `apellido1` VARCHAR(191) NULL,
    `apellido2` VARCHAR(191) NULL,
    `condicion` VARCHAR(191) NULL,
    `direccion` VARCHAR(191) NULL,
    `fecha_nacimiento` DATETIME(3) NULL,
    `genero` VARCHAR(191) NULL,
    `nombre1` VARCHAR(191) NULL,
    `nombre2` VARCHAR(191) NULL,
    `nombre_completo` VARCHAR(191) NULL,
    `telefono` VARCHAR(191) NULL,
    `tipoasegurado` INTEGER NULL,
    `estado_civil_idestado_civil1` INTEGER NULL,
    `nacionalidad_id_nacionalidad` INTEGER NULL,

    PRIMARY KEY (`idpersona`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Empleado` (
    `idempleado` INTEGER NOT NULL AUTO_INCREMENT,
    `activo` BOOLEAN NOT NULL,
    `codigo_empleado` VARCHAR(191) NULL,
    `cuenta_bancaria` VARCHAR(191) NULL,
    `desempeno` VARCHAR(191) NULL,
    `fecha_exclusion` DATETIME(3) NULL,
    `fecha_inclusion` DATETIME(3) NULL,
    `fecha_ingreso` DATETIME(3) NULL,
    `fecha_salida` DATETIME(3) NULL,
    `fecha_salida_esperada` DATETIME(3) NULL,
    `forma_de_pago` INTEGER NULL,
    `funcion` VARCHAR(191) NULL,
    `numero_transaccion` VARCHAR(191) NULL,
    `salario` DOUBLE NOT NULL,
    `tipo_contrato` VARCHAR(191) NULL,
    `tipo_cuenta` INTEGER NULL,
    `banco_idbanco` INTEGER NULL,
    `persona_idpersona` INTEGER NULL,
    `poliza_numero_poliza` VARCHAR(191) NULL,
    `proyecto_presupuesto` INTEGER NULL,
    `puesto_idpuesto` INTEGER NULL,
    `terminacion_idterminacion` INTEGER NULL,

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
    `empleado_idempleado` INTEGER NULL,
    `periodopago_idperiodopago` VARCHAR(191) NULL,

    PRIMARY KEY (`idlibrosalarios`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Usuario` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `nombre` VARCHAR(191) NULL,
    `login` VARCHAR(191) NOT NULL,
    `password` VARCHAR(191) NOT NULL,
    `perfil` VARCHAR(191) NULL,
    `activo` BOOLEAN NOT NULL DEFAULT true,

    UNIQUE INDEX `Usuario_login_key`(`login`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `AccionPersonal` ADD CONSTRAINT `AccionPersonal_poliza_numero_poliza_fkey` FOREIGN KEY (`poliza_numero_poliza`) REFERENCES `Poliza`(`numero_poliza`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `AccionPersonal` ADD CONSTRAINT `AccionPersonal_proyecto_presupuesto_fkey` FOREIGN KEY (`proyecto_presupuesto`) REFERENCES `Proyecto`(`presupuesto`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `AccionPersonal` ADD CONSTRAINT `AccionPersonal_puesto_idpuesto_fkey` FOREIGN KEY (`puesto_idpuesto`) REFERENCES `Puesto`(`idpuesto`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `AccionPersonal` ADD CONSTRAINT `AccionPersonal_banco_idbanco_fkey` FOREIGN KEY (`banco_idbanco`) REFERENCES `Banco`(`idbanco`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Persona` ADD CONSTRAINT `Persona_nacionalidad_id_nacionalidad_fkey` FOREIGN KEY (`nacionalidad_id_nacionalidad`) REFERENCES `Nacionalidad`(`id_nacionalidad`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Persona` ADD CONSTRAINT `Persona_estado_civil_idestado_civil1_fkey` FOREIGN KEY (`estado_civil_idestado_civil1`) REFERENCES `EstadoCivil`(`idestado_civil`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Empleado` ADD CONSTRAINT `Empleado_banco_idbanco_fkey` FOREIGN KEY (`banco_idbanco`) REFERENCES `Banco`(`idbanco`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Empleado` ADD CONSTRAINT `Empleado_persona_idpersona_fkey` FOREIGN KEY (`persona_idpersona`) REFERENCES `Persona`(`idpersona`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Empleado` ADD CONSTRAINT `Empleado_poliza_numero_poliza_fkey` FOREIGN KEY (`poliza_numero_poliza`) REFERENCES `Poliza`(`numero_poliza`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Empleado` ADD CONSTRAINT `Empleado_proyecto_presupuesto_fkey` FOREIGN KEY (`proyecto_presupuesto`) REFERENCES `Proyecto`(`presupuesto`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Empleado` ADD CONSTRAINT `Empleado_puesto_idpuesto_fkey` FOREIGN KEY (`puesto_idpuesto`) REFERENCES `Puesto`(`idpuesto`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Empleado` ADD CONSTRAINT `Empleado_terminacion_idterminacion_fkey` FOREIGN KEY (`terminacion_idterminacion`) REFERENCES `Terminacion`(`idterminacion`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `LibroSalarios` ADD CONSTRAINT `LibroSalarios_empleado_idempleado_fkey` FOREIGN KEY (`empleado_idempleado`) REFERENCES `Empleado`(`idempleado`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `LibroSalarios` ADD CONSTRAINT `LibroSalarios_periodopago_idperiodopago_fkey` FOREIGN KEY (`periodopago_idperiodopago`) REFERENCES `PeriodoPago`(`idperiodopago`) ON DELETE SET NULL ON UPDATE CASCADE;
