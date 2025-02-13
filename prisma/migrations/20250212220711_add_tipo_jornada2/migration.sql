/*
  Warnings:

  - You are about to drop the column `tipo_cuenta` on the `AccionPersonal` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE `AccionPersonal` DROP COLUMN `tipo_cuenta`,
    ADD COLUMN `tipo_jornada` INTEGER NULL;
