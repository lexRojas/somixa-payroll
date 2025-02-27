/*
  Warnings:

  - You are about to drop the `LibroSalarios_CCSS` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `_LibroDeduccionesToLibroSalarios_CCSS` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE `LibroSalarios_CCSS` DROP FOREIGN KEY `LibroSalarios_CCSS_empleado_idempleado_fkey`;

-- DropForeignKey
ALTER TABLE `_LibroDeduccionesToLibroSalarios_CCSS` DROP FOREIGN KEY `_LibroDeduccionesToLibroSalarios_CCSS_A_fkey`;

-- DropForeignKey
ALTER TABLE `_LibroDeduccionesToLibroSalarios_CCSS` DROP FOREIGN KEY `_LibroDeduccionesToLibroSalarios_CCSS_B_fkey`;

-- DropTable
DROP TABLE `LibroSalarios_CCSS`;

-- DropTable
DROP TABLE `_LibroDeduccionesToLibroSalarios_CCSS`;

-- CreateTable
CREATE TABLE `LibroSalariosCCSS` (
    `idlibrosalarios` INTEGER NOT NULL AUTO_INCREMENT,
    `horas_dobles` DOUBLE NOT NULL,
    `horas_extras` DOUBLE NOT NULL,
    `horas_feriadosnobl` DOUBLE NOT NULL,
    `horas_feriadosobl` DOUBLE NOT NULL,
    `horas_ordinarias` DOUBLE NOT NULL,
    `horas_triples` DOUBLE NOT NULL,
    `monto_deducciones_asignadas` DOUBLE NOT NULL,
    `monto_deducciones_ley` DOUBLE NOT NULL,
    `monto_deducciones_prestamos` DOUBLE NOT NULL,
    `monto_dobles` DOUBLE NOT NULL,
    `monto_extras` DOUBLE NOT NULL,
    `monto_feriadonobl` DOUBLE NOT NULL,
    `monto_feriadosobl` DOUBLE NOT NULL,
    `monto_ordinario` DOUBLE NOT NULL,
    `monto_salario_bruto` DOUBLE NOT NULL,
    `monto_salario_neto` DOUBLE NOT NULL,
    `monto_triple` DOUBLE NOT NULL,
    `empleado_idempleado` INTEGER NOT NULL,
    `periodopago_idperiodopago` VARCHAR(191) NOT NULL,
    `dias_AUS` INTEGER NOT NULL DEFAULT 0,
    `dias_DES` INTEGER NOT NULL DEFAULT 0,
    `dias_FER` INTEGER NOT NULL DEFAULT 0,
    `dias_TRA` INTEGER NOT NULL DEFAULT 0,
    `dias_VAC` INTEGER NOT NULL DEFAULT 0,

    PRIMARY KEY (`idlibrosalarios`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
