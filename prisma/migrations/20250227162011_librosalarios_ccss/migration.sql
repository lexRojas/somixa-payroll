-- CreateTable
CREATE TABLE `LibroSalarios_CCSS` (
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
CREATE TABLE `_LibroDeduccionesToLibroSalarios_CCSS` (
    `A` INTEGER NOT NULL,
    `B` INTEGER NOT NULL,

    UNIQUE INDEX `_LibroDeduccionesToLibroSalarios_CCSS_AB_unique`(`A`, `B`),
    INDEX `_LibroDeduccionesToLibroSalarios_CCSS_B_index`(`B`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `LibroSalarios_CCSS` ADD CONSTRAINT `LibroSalarios_CCSS_empleado_idempleado_fkey` FOREIGN KEY (`empleado_idempleado`) REFERENCES `Empleado`(`idempleado`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `_LibroDeduccionesToLibroSalarios_CCSS` ADD CONSTRAINT `_LibroDeduccionesToLibroSalarios_CCSS_A_fkey` FOREIGN KEY (`A`) REFERENCES `LibroDeducciones`(`idlibrodeducciones`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `_LibroDeduccionesToLibroSalarios_CCSS` ADD CONSTRAINT `_LibroDeduccionesToLibroSalarios_CCSS_B_fkey` FOREIGN KEY (`B`) REFERENCES `LibroSalarios_CCSS`(`idlibrosalarios`) ON DELETE CASCADE ON UPDATE CASCADE;
