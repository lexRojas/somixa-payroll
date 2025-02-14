/*
  Warnings:

  - Made the column `proyecto_presupuesto` on table `Empleado` required. This step will fail if there are existing NULL values in that column.
  - Made the column `puesto_idpuesto` on table `Empleado` required. This step will fail if there are existing NULL values in that column.

*/
-- DropForeignKey
ALTER TABLE `Empleado` DROP FOREIGN KEY `Empleado_proyecto_presupuesto_fkey`;

-- DropForeignKey
ALTER TABLE `Empleado` DROP FOREIGN KEY `Empleado_puesto_idpuesto_fkey`;

-- AlterTable
ALTER TABLE `Empleado` MODIFY `proyecto_presupuesto` INTEGER NOT NULL,
    MODIFY `puesto_idpuesto` INTEGER NOT NULL;

-- AddForeignKey
ALTER TABLE `Empleado` ADD CONSTRAINT `Empleado_proyecto_presupuesto_fkey` FOREIGN KEY (`proyecto_presupuesto`) REFERENCES `Proyecto`(`presupuesto`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Empleado` ADD CONSTRAINT `Empleado_puesto_idpuesto_fkey` FOREIGN KEY (`puesto_idpuesto`) REFERENCES `Puesto`(`idpuesto`) ON DELETE RESTRICT ON UPDATE CASCADE;
