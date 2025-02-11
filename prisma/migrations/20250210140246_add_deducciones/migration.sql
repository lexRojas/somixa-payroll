-- CreateTable
CREATE TABLE `DeduccionesParticulares` (
    `iddeduccionesgenerales` INTEGER NOT NULL AUTO_INCREMENT,
    `monto` DOUBLE NOT NULL,
    `descripcion` VARCHAR(191) NOT NULL,
    `empleado_idempleado` INTEGER NULL,
    `periodopago_idperiodopago` VARCHAR(191) NULL,

    PRIMARY KEY (`iddeduccionesgenerales`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `DeduccionesParticulares` ADD CONSTRAINT `DeduccionesParticulares_empleado_idempleado_fkey` FOREIGN KEY (`empleado_idempleado`) REFERENCES `Empleado`(`idempleado`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `DeduccionesParticulares` ADD CONSTRAINT `DeduccionesParticulares_periodopago_idperiodopago_fkey` FOREIGN KEY (`periodopago_idperiodopago`) REFERENCES `PeriodoPago`(`idperiodopago`) ON DELETE SET NULL ON UPDATE CASCADE;
