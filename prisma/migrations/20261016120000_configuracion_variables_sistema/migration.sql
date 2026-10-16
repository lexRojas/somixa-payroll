-- AlterTable
ALTER TABLE `RegistoPagos` MODIFY `horas_almuerzo` DOUBLE NOT NULL DEFAULT 1;

-- CreateTable
CREATE TABLE `ConfiguracionSistemaVersion` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `numero` INTEGER NOT NULL,
    `factor_horas_extras` DECIMAL(6, 3) NOT NULL,
    `factor_horas_dobles` DECIMAL(6, 3) NOT NULL,
    `factor_horas_triples` DECIMAL(6, 3) NOT NULL,
    `horas_feriado` DECIMAL(5, 2) NOT NULL,
    `creado_por` VARCHAR(191) NOT NULL,
    `fecha_creacion` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `ConfiguracionSistemaVersion_numero_key`(`numero`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `HorarioSistemaVersion` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `configuracion_version_id` INTEGER NOT NULL,
    `dia_semana` INTEGER NOT NULL,
    `laborable` BOOLEAN NOT NULL,
    `hora_entrada` VARCHAR(5) NOT NULL,
    `hora_salida` VARCHAR(5) NOT NULL,
    `horas_almuerzo` DECIMAL(5, 2) NOT NULL,

    INDEX `HorarioSistemaVersion_configuracion_version_id_fkey`(`configuracion_version_id`),
    UNIQUE INDEX `HorarioSistemaVersion_configuracion_version_id_dia_semana_key`(`configuracion_version_id`, `dia_semana`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `ConfiguracionSistema` (
    `id` INTEGER NOT NULL,
    `version_vigente_id` INTEGER NOT NULL,

    UNIQUE INDEX `ConfiguracionSistema_version_vigente_id_key`(`version_vigente_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AlterTable
ALTER TABLE `LibroSalarios` ADD COLUMN `configuracion_version_id` INTEGER NULL;

-- AlterTable
ALTER TABLE `LibroSalariosCCSS` ADD COLUMN `configuracion_version_id` INTEGER NULL;

-- CreateIndex
CREATE INDEX `LibroSalarios_configuracion_version_id_fkey` ON `LibroSalarios`(`configuracion_version_id`);

-- CreateIndex
CREATE INDEX `LibroSalariosCCSS_configuracion_version_id_fkey` ON `LibroSalariosCCSS`(`configuracion_version_id`);

-- AddForeignKey
ALTER TABLE `HorarioSistemaVersion` ADD CONSTRAINT `HorarioSistemaVersion_configuracion_version_id_fkey` FOREIGN KEY (`configuracion_version_id`) REFERENCES `ConfiguracionSistemaVersion`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ConfiguracionSistema` ADD CONSTRAINT `ConfiguracionSistema_version_vigente_id_fkey` FOREIGN KEY (`version_vigente_id`) REFERENCES `ConfiguracionSistemaVersion`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `LibroSalarios` ADD CONSTRAINT `LibroSalarios_configuracion_version_id_fkey` FOREIGN KEY (`configuracion_version_id`) REFERENCES `ConfiguracionSistemaVersion`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `LibroSalariosCCSS` ADD CONSTRAINT `LibroSalariosCCSS_configuracion_version_id_fkey` FOREIGN KEY (`configuracion_version_id`) REFERENCES `ConfiguracionSistemaVersion`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- Seed: versión inicial aprobada
INSERT INTO `ConfiguracionSistemaVersion` (
    `id`, `numero`, `factor_horas_extras`, `factor_horas_dobles`,
    `factor_horas_triples`, `horas_feriado`, `creado_por`
) VALUES (1, 1, 1.500, 2.000, 3.000, 8.00, 'sistema');

INSERT INTO `HorarioSistemaVersion` (
    `configuracion_version_id`, `dia_semana`, `laborable`,
    `hora_entrada`, `hora_salida`, `horas_almuerzo`
) VALUES
    (1, 0, FALSE, '00:00', '00:00', 0.00),
    (1, 1, TRUE,  '07:00', '17:00', 1.00),
    (1, 2, TRUE,  '07:00', '17:00', 1.00),
    (1, 3, TRUE,  '07:00', '17:00', 1.00),
    (1, 4, TRUE,  '07:00', '17:00', 1.00),
    (1, 5, TRUE,  '07:00', '17:00', 1.00),
    (1, 6, TRUE,  '07:00', '12:00', 0.00);

INSERT INTO `ConfiguracionSistema` (`id`, `version_vigente_id`) VALUES (1, 1);
