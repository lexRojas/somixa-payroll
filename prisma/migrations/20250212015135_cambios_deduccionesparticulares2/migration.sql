/*
  Warnings:

  - Made the column `empleado_idempleado` on table `DeduccionesParticulares` required. This step will fail if there are existing NULL values in that column.
  - Made the column `periodopago_idperiodopago` on table `DeduccionesParticulares` required. This step will fail if there are existing NULL values in that column.

*/
-- DropForeignKey
ALTER TABLE `DeduccionesParticulares` DROP FOREIGN KEY `DeduccionesParticulares_empleado_idempleado_fkey`;

-- DropForeignKey
ALTER TABLE `DeduccionesParticulares` DROP FOREIGN KEY `DeduccionesParticulares_periodopago_idperiodopago_fkey`;

-- AlterTable
ALTER TABLE `DeduccionesParticulares` MODIFY `empleado_idempleado` INTEGER NOT NULL,
    MODIFY `periodopago_idperiodopago` VARCHAR(191) NOT NULL;

-- AddForeignKey
ALTER TABLE `DeduccionesParticulares` ADD CONSTRAINT `DeduccionesParticulares_empleado_idempleado_fkey` FOREIGN KEY (`empleado_idempleado`) REFERENCES `Empleado`(`idempleado`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `DeduccionesParticulares` ADD CONSTRAINT `DeduccionesParticulares_periodopago_idperiodopago_fkey` FOREIGN KEY (`periodopago_idperiodopago`) REFERENCES `PeriodoPago`(`idperiodopago`) ON DELETE RESTRICT ON UPDATE CASCADE;
