/*
  Warnings:

  - Added the required column `fecha_str` to the `test` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `test` ADD COLUMN `fecha_str` VARCHAR(191) NOT NULL;
