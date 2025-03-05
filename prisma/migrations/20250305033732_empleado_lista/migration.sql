-- DropForeignKey
ALTER TABLE `Empleado` DROP FOREIGN KEY `Empleado_persona_idpersona_fkey`;

-- DropIndex
DROP INDEX `Empleado_persona_idpersona_key` ON `Empleado`;

