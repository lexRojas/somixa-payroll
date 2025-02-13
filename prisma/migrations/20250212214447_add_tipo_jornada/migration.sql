/*
  Warnings:

  - You are about to drop the column `tipo_cuenta` on the `Empleado` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE `Empleado` DROP COLUMN `tipo_cuenta`,
    ADD COLUMN `tipo_jornada` INTEGER NULL;
