-- AlterTable
ALTER TABLE `accionpersonal` MODIFY `fechacambio` VARCHAR(191) NOT NULL,
    MODIFY `fecha_exclusion` VARCHAR(191) NOT NULL,
    MODIFY `fecha_inclusion` VARCHAR(191) NOT NULL,
    MODIFY `fecha_ingreso` VARCHAR(191) NOT NULL,
    MODIFY `fecha_salida` VARCHAR(191) NOT NULL,
    MODIFY `fecha_salida_esperada` VARCHAR(191) NOT NULL;

-- AlterTable
ALTER TABLE `calendario` MODIFY `fecha` VARCHAR(191) NOT NULL;

-- AlterTable
ALTER TABLE `deduccionesparticulares` MODIFY `fecha` VARCHAR(191) NULL;

-- AlterTable
ALTER TABLE `empleado` MODIFY `fecha_exclusion` VARCHAR(191) NULL,
    MODIFY `fecha_inclusion` VARCHAR(191) NULL,
    MODIFY `fecha_ingreso` VARCHAR(191) NOT NULL,
    MODIFY `fecha_salida` VARCHAR(191) NULL,
    MODIFY `fecha_salida_esperada` VARCHAR(191) NOT NULL;

-- AlterTable
ALTER TABLE `periodopago` MODIFY `fechafinal` VARCHAR(191) NOT NULL,
    MODIFY `fechainicio` VARCHAR(191) NOT NULL;

-- AlterTable
ALTER TABLE `registopagos` MODIFY `fecha` VARCHAR(191) NOT NULL;

-- AlterTable
ALTER TABLE `test` MODIFY `fecha` VARCHAR(191) NOT NULL,
    MODIFY `fecha2` VARCHAR(191) NOT NULL;
