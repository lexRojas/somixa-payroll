-- CreateTable
CREATE TABLE `LibroDeducciones` (
    `idlibrodeducciones` INTEGER NOT NULL AUTO_INCREMENT,
    `descripcion` VARCHAR(200) NOT NULL,
    `montoaplicado` DOUBLE NOT NULL,
    `empleado_idempleado` INTEGER NOT NULL,
    `periodopago_idperiodopago` VARCHAR(7) NOT NULL,

    PRIMARY KEY (`idlibrodeducciones`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `LibroDeducciones` ADD CONSTRAINT `LibroDeducciones_empleado_idempleado_fkey` FOREIGN KEY (`empleado_idempleado`) REFERENCES `Empleado`(`idempleado`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `LibroDeducciones` ADD CONSTRAINT `LibroDeducciones_periodopago_idperiodopago_fkey` FOREIGN KEY (`periodopago_idperiodopago`) REFERENCES `PeriodoPago`(`idperiodopago`) ON DELETE RESTRICT ON UPDATE CASCADE;
