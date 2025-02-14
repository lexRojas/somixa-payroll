/*
  Warnings:

  - Made the column `empleado_idempleado` on table `LibroSalarios` required. This step will fail if there are existing NULL values in that column.
  - Made the column `periodopago_idperiodopago` on table `LibroSalarios` required. This step will fail if there are existing NULL values in that column.

*/
-- DropForeignKey
ALTER TABLE `LibroSalarios` DROP FOREIGN KEY `LibroSalarios_empleado_idempleado_fkey`;

-- DropForeignKey
ALTER TABLE `LibroSalarios` DROP FOREIGN KEY `LibroSalarios_periodopago_idperiodopago_fkey`;

-- AlterTable
ALTER TABLE `LibroSalarios` MODIFY `empleado_idempleado` INTEGER NOT NULL,
    MODIFY `periodopago_idperiodopago` VARCHAR(191) NOT NULL;

-- AddForeignKey
ALTER TABLE `LibroSalarios` ADD CONSTRAINT `LibroSalarios_empleado_idempleado_fkey` FOREIGN KEY (`empleado_idempleado`) REFERENCES `Empleado`(`idempleado`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `LibroSalarios` ADD CONSTRAINT `LibroSalarios_periodopago_idperiodopago_fkey` FOREIGN KEY (`periodopago_idperiodopago`) REFERENCES `PeriodoPago`(`idperiodopago`) ON DELETE RESTRICT ON UPDATE CASCADE;
