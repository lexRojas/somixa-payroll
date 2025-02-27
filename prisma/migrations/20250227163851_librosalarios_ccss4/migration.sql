/*
  Warnings:

  - The primary key for the `LibroSalariosCCSS` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `idlibrosalarios` on the `LibroSalariosCCSS` table. All the data in the column will be lost.
  - Added the required column `idlibrosalariosCCSS` to the `LibroSalariosCCSS` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `LibroDeducciones` ADD COLUMN `librosalariosCCSS_idlibrosalariosCCSS` INTEGER NULL;

-- AlterTable
ALTER TABLE `LibroSalariosCCSS` DROP PRIMARY KEY,
    DROP COLUMN `idlibrosalarios`,
    ADD COLUMN `idlibrosalariosCCSS` INTEGER NOT NULL AUTO_INCREMENT,
    ADD PRIMARY KEY (`idlibrosalariosCCSS`);

-- AddForeignKey
ALTER TABLE `LibroDeducciones` ADD CONSTRAINT `LibroDeducciones_librosalariosCCSS_idlibrosalariosCCSS_fkey` FOREIGN KEY (`librosalariosCCSS_idlibrosalariosCCSS`) REFERENCES `LibroSalariosCCSS`(`idlibrosalariosCCSS`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `LibroSalariosCCSS` ADD CONSTRAINT `LibroSalariosCCSS_empleado_idempleado_fkey` FOREIGN KEY (`empleado_idempleado`) REFERENCES `Empleado`(`idempleado`) ON DELETE RESTRICT ON UPDATE CASCADE;
