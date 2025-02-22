/*
  Warnings:

  - You are about to drop the column `dias_ausentes` on the `LibroSalarios` table. All the data in the column will be lost.
  - You are about to drop the column `dias_laborados` on the `LibroSalarios` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE `LibroSalarios` DROP COLUMN `dias_ausentes`,
    DROP COLUMN `dias_laborados`,
    ADD COLUMN `dias_AUS` INTEGER NOT NULL DEFAULT 0,
    ADD COLUMN `dias_DES` INTEGER NOT NULL DEFAULT 0,
    ADD COLUMN `dias_FER` INTEGER NOT NULL DEFAULT 0,
    ADD COLUMN `dias_TRA` INTEGER NOT NULL DEFAULT 0,
    ADD COLUMN `dias_VAC` INTEGER NOT NULL DEFAULT 0;
