-- AlterTable
ALTER TABLE `AccionPersonal` MODIFY `fechacambio` VARCHAR(191) NOT NULL,
    MODIFY `fecha_exclusion` VARCHAR(191) NOT NULL,
    MODIFY `fecha_inclusion` VARCHAR(191) NOT NULL,
    MODIFY `fecha_ingreso` VARCHAR(191) NOT NULL,
    MODIFY `fecha_salida` VARCHAR(191) NOT NULL,
    MODIFY `fecha_salida_esperada` VARCHAR(191) NOT NULL;

-- AlterTable
ALTER TABLE `Calendario` MODIFY `fecha` VARCHAR(191) NOT NULL;

-- AlterTable
ALTER TABLE `DeduccionesParticulares` MODIFY `fecha` VARCHAR(191) NULL;

-- AlterTable
ALTER TABLE `Empleado` MODIFY `fecha_exclusion` VARCHAR(191) NULL,
    MODIFY `fecha_inclusion` VARCHAR(191) NULL,
    MODIFY `fecha_ingreso` VARCHAR(191) NOT NULL,
    MODIFY `fecha_salida` VARCHAR(191) NULL,
    MODIFY `fecha_salida_esperada` VARCHAR(191) NOT NULL;

-- AlterTable
ALTER TABLE `PeriodoPago` MODIFY `fechafinal` VARCHAR(191) NOT NULL,
    MODIFY `fechainicio` VARCHAR(191) NOT NULL;

-- AlterTable
ALTER TABLE `RegistoPagos` MODIFY `fecha` VARCHAR(191) NOT NULL;

-- AlterTable
ALTER TABLE `test` MODIFY `fecha` VARCHAR(191) NOT NULL,
    MODIFY `fecha2` VARCHAR(191) NOT NULL;
