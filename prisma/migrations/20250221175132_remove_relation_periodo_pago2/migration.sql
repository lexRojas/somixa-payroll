-- DropForeignKey
ALTER TABLE `DeduccionesParticulares` DROP FOREIGN KEY `DeduccionesParticulares_periodopago_idperiodopago_fkey`;

-- DropForeignKey
ALTER TABLE `LibroDeducciones` DROP FOREIGN KEY `LibroDeducciones_periodopago_idperiodopago_fkey`;

-- DropIndex
DROP INDEX `DeduccionesParticulares_periodopago_idperiodopago_fkey` ON `DeduccionesParticulares`;

-- DropIndex
DROP INDEX `LibroDeducciones_periodopago_idperiodopago_fkey` ON `LibroDeducciones`;
