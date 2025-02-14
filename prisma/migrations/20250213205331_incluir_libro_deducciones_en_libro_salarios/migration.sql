-- AlterTable
ALTER TABLE `LibroDeducciones` ADD COLUMN `librosalarios_idlibrosalarios` INTEGER NULL;

-- AddForeignKey
ALTER TABLE `LibroDeducciones` ADD CONSTRAINT `LibroDeducciones_librosalarios_idlibrosalarios_fkey` FOREIGN KEY (`librosalarios_idlibrosalarios`) REFERENCES `LibroSalarios`(`idlibrosalarios`) ON DELETE SET NULL ON UPDATE CASCADE;
