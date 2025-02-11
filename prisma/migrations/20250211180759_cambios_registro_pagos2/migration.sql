/*
  Warnings:

  - Made the column `fecha` on table `RegistoPagos` required. This step will fail if there are existing NULL values in that column.
  - Made the column `idsiglaasistencia` on table `RegistoPagos` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE `RegistoPagos` MODIFY `fecha` DATETIME(3) NOT NULL,
    MODIFY `idsiglaasistencia` VARCHAR(3) NOT NULL;
