/*
  Warnings:

  - The primary key for the `Persona` table will be changed. If it partially fails, the table could be left without primary key constraint.

*/
-- DropForeignKey
ALTER TABLE `Empleado` DROP FOREIGN KEY `Empleado_persona_idpersona_fkey`;

-- AlterTable
ALTER TABLE `Empleado` MODIFY `persona_idpersona` VARCHAR(191) NOT NULL;

-- AlterTable
ALTER TABLE `Persona` DROP PRIMARY KEY,
    MODIFY `idpersona` VARCHAR(191) NOT NULL,
    ADD PRIMARY KEY (`idpersona`);

-- AddForeignKey
ALTER TABLE `Empleado` ADD CONSTRAINT `Empleado_persona_idpersona_fkey` FOREIGN KEY (`persona_idpersona`) REFERENCES `Persona`(`idpersona`) ON DELETE RESTRICT ON UPDATE CASCADE;
