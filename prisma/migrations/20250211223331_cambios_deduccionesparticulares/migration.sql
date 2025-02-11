/*
  Warnings:

  - The primary key for the `DeduccionesParticulares` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `iddeduccionesgenerales` on the `DeduccionesParticulares` table. All the data in the column will be lost.
  - Added the required column `iddeduccionesparticulares` to the `DeduccionesParticulares` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `DeduccionesParticulares` DROP PRIMARY KEY,
    DROP COLUMN `iddeduccionesgenerales`,
    ADD COLUMN `iddeduccionesparticulares` INTEGER NOT NULL AUTO_INCREMENT,
    ADD PRIMARY KEY (`iddeduccionesparticulares`);
