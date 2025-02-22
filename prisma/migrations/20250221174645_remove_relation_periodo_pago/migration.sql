-- DropForeignKey
ALTER TABLE `LibroSalarios` DROP FOREIGN KEY `LibroSalarios_periodopago_idperiodopago_fkey`;

-- DropIndex
DROP INDEX `LibroSalarios_periodopago_idperiodopago_fkey` ON `LibroSalarios`;
