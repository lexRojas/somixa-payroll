-- AlterTable
ALTER TABLE `LibroSalarios` ADD COLUMN `dias_ausentes` INTEGER NOT NULL DEFAULT 0,
    ADD COLUMN `dias_laborados` INTEGER NOT NULL DEFAULT 0;
