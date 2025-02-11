/*
  Warnings:

  - You are about to alter the column `periodopago_idperiodopago` on the `RegistoPagos` table. The data in that column could be lost. The data in that column will be cast from `VarChar(255)` to `VarChar(7)`.
  - Made the column `hora_final` on table `RegistoPagos` required. This step will fail if there are existing NULL values in that column.
  - Made the column `hora_inicio` on table `RegistoPagos` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE `RegistoPagos` ADD COLUMN `horas_almuerzo` INTEGER NOT NULL DEFAULT 1,
    MODIFY `hora_final` VARCHAR(5) NOT NULL,
    MODIFY `hora_inicio` VARCHAR(5) NOT NULL,
    MODIFY `periodopago_idperiodopago` VARCHAR(7) NOT NULL;
