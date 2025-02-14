/*
  Warnings:

  - Made the column `librosalarios_idlibrosalarios` on table `LibroDeducciones` required. This step will fail if there are existing NULL values in that column.

*/
-- DropForeignKey
ALTER TABLE `LibroDeducciones` DROP FOREIGN KEY `LibroDeducciones_librosalarios_idlibrosalarios_fkey`;

-- AlterTable
ALTER TABLE `LibroDeducciones` MODIFY `librosalarios_idlibrosalarios` INTEGER NOT NULL;

-- AddForeignKey
ALTER TABLE `LibroDeducciones` ADD CONSTRAINT `LibroDeducciones_librosalarios_idlibrosalarios_fkey` FOREIGN KEY (`librosalarios_idlibrosalarios`) REFERENCES `LibroSalarios`(`idlibrosalarios`) ON DELETE RESTRICT ON UPDATE CASCADE;
