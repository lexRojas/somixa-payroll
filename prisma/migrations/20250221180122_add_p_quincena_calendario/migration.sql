/*
  Warnings:

  - You are about to drop the column `periodo_pago_ins` on the `Calendario` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE `Calendario` DROP COLUMN `periodo_pago_ins`,
    ADD COLUMN `p_quincena` VARCHAR(191) NOT NULL DEFAULT '';
