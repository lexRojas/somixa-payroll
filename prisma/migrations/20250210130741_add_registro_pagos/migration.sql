-- CreateTable
CREATE TABLE `RegistoPagos` (
    `idregistropagos` BIGINT NOT NULL AUTO_INCREMENT,
    `fecha` DATETIME(3) NULL,
    `hora_final` DATETIME(3) NULL,
    `hora_inicio` DATETIME(3) NULL,
    `horas_extras` DOUBLE NOT NULL,
    `horas_ordinarias` DOUBLE NOT NULL,
    `idsiglaasistencia` VARCHAR(3) NULL,
    `tipo_pago` VARCHAR(3) NULL,
    `empleado_idempleado` INTEGER NOT NULL,
    `periodopago_idperiodopago` VARCHAR(255) NOT NULL,

    PRIMARY KEY (`idregistropagos`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
