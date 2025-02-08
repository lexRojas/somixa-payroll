/*
  Warnings:

  - You are about to drop the column `fecha_nacimiento` on the `Persona` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE `Persona` DROP COLUMN `fecha_nacimiento`,
    ADD COLUMN `correo_electronico` VARCHAR(191) NULL;
