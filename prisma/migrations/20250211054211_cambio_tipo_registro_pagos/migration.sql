/*
  Warnings:

  - The primary key for the `RegistoPagos` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to alter the column `idregistropagos` on the `RegistoPagos` table. The data in that column could be lost. The data in that column will be cast from `BigInt` to `Int`.

*/
-- AlterTable
ALTER TABLE `RegistoPagos` DROP PRIMARY KEY,
    MODIFY `idregistropagos` INTEGER NOT NULL AUTO_INCREMENT,
    ADD PRIMARY KEY (`idregistropagos`);
