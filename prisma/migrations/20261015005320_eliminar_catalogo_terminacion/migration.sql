/*
  Warnings:

  - You are about to drop the column `terminacion_idterminacion` on the `Empleado` table. All the data in the column will be lost.
  - You are about to drop the `Terminacion` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE `Empleado` DROP FOREIGN KEY `Empleado_terminacion_idterminacion_fkey`;

-- DropIndex
DROP INDEX `Empleado_terminacion_idterminacion_fkey` ON `Empleado`;

-- AlterTable
ALTER TABLE `Empleado` DROP COLUMN `terminacion_idterminacion`;

-- DropTable
DROP TABLE `Terminacion`;
