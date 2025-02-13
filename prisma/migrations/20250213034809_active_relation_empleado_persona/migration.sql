/*
  Warnings:

  - A unique constraint covering the columns `[persona_idpersona]` on the table `Empleado` will be added. If there are existing duplicate values, this will fail.
  - Made the column `persona_idpersona` on table `Empleado` required. This step will fail if there are existing NULL values in that column.

*/
-- DropForeignKey
ALTER TABLE `Empleado` DROP FOREIGN KEY `Empleado_persona_idpersona_fkey`;

-- AlterTable
ALTER TABLE `Empleado` MODIFY `persona_idpersona` INTEGER NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX `Empleado_persona_idpersona_key` ON `Empleado`(`persona_idpersona`);

-- AddForeignKey
ALTER TABLE `Empleado` ADD CONSTRAINT `Empleado_persona_idpersona_fkey` FOREIGN KEY (`persona_idpersona`) REFERENCES `Persona`(`idpersona`) ON DELETE RESTRICT ON UPDATE CASCADE;
