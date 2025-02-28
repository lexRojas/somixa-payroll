-- DropForeignKey
ALTER TABLE `LibroDeducciones` DROP FOREIGN KEY `LibroDeducciones_librosalariosCCSS_idlibrosalariosCCSS_fkey`;

-- DropIndex
DROP INDEX `LibroDeducciones_librosalariosCCSS_idlibrosalariosCCSS_fkey` ON `LibroDeducciones`;
