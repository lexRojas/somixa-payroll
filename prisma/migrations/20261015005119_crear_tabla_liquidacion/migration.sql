-- CreateTable
CREATE TABLE `Liquidacion` (
    `idliquidacion` INTEGER NOT NULL AUTO_INCREMENT,
    `estado` VARCHAR(191) NOT NULL DEFAULT 'pendiente',
    `empleado_idempleado` INTEGER NOT NULL,
    `codigo_empleado` VARCHAR(191) NOT NULL,
    `nombre_completo` VARCHAR(191) NOT NULL,
    `puesto` VARCHAR(191) NOT NULL,
    `salario` DOUBLE NOT NULL,
    `unidad_pago` INTEGER NOT NULL,
    `fecha_ingreso` VARCHAR(191) NOT NULL,
    `fecha_salida` VARCHAR(191) NOT NULL,
    `motivo_salida` VARCHAR(191) NOT NULL,
    `tipo_preaviso` VARCHAR(191) NOT NULL,
    `saldo_vacaciones` DOUBLE NOT NULL,
    `dias_laborados` INTEGER NOT NULL,
    `promedio_diario` DOUBLE NOT NULL,
    `monto_cesantia` DOUBLE NOT NULL,
    `monto_preaviso` DOUBLE NOT NULL,
    `monto_aguinaldo` DOUBLE NOT NULL,
    `monto_vacaciones` DOUBLE NOT NULL,
    `monto_total` DOUBLE NOT NULL,
    `payload` JSON NOT NULL,
    `fecha_registro` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `Liquidacion_empleado_idempleado_key`(`empleado_idempleado`),
    PRIMARY KEY (`idliquidacion`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `Liquidacion` ADD CONSTRAINT `Liquidacion_empleado_idempleado_fkey` FOREIGN KEY (`empleado_idempleado`) REFERENCES `Empleado`(`idempleado`) ON DELETE RESTRICT ON UPDATE CASCADE;
