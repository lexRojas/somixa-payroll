/*
  Warnings:

  - Made the column `codigo_empleado` on table `AccionPersonal` required. This step will fail if there are existing NULL values in that column.
  - Made the column `cuenta_bancaria` on table `AccionPersonal` required. This step will fail if there are existing NULL values in that column.
  - Made the column `desempeno` on table `AccionPersonal` required. This step will fail if there are existing NULL values in that column.
  - Made the column `fechacambio` on table `AccionPersonal` required. This step will fail if there are existing NULL values in that column.
  - Made the column `fecha_exclusion` on table `AccionPersonal` required. This step will fail if there are existing NULL values in that column.
  - Made the column `fecha_inclusion` on table `AccionPersonal` required. This step will fail if there are existing NULL values in that column.
  - Made the column `fecha_ingreso` on table `AccionPersonal` required. This step will fail if there are existing NULL values in that column.
  - Made the column `fecha_salida` on table `AccionPersonal` required. This step will fail if there are existing NULL values in that column.
  - Made the column `fecha_salida_esperada` on table `AccionPersonal` required. This step will fail if there are existing NULL values in that column.
  - Made the column `forma_de_pago` on table `AccionPersonal` required. This step will fail if there are existing NULL values in that column.
  - Made the column `funcion` on table `AccionPersonal` required. This step will fail if there are existing NULL values in that column.
  - Made the column `numero_transaccion` on table `AccionPersonal` required. This step will fail if there are existing NULL values in that column.
  - Made the column `observaciones` on table `AccionPersonal` required. This step will fail if there are existing NULL values in that column.
  - Made the column `tipoaccionpersonal` on table `AccionPersonal` required. This step will fail if there are existing NULL values in that column.
  - Made the column `tipo_contrato` on table `AccionPersonal` required. This step will fail if there are existing NULL values in that column.
  - Made the column `banco_idbanco` on table `AccionPersonal` required. This step will fail if there are existing NULL values in that column.
  - Made the column `poliza_numero_poliza` on table `AccionPersonal` required. This step will fail if there are existing NULL values in that column.
  - Made the column `proyecto_presupuesto` on table `AccionPersonal` required. This step will fail if there are existing NULL values in that column.
  - Made the column `puesto_idpuesto` on table `AccionPersonal` required. This step will fail if there are existing NULL values in that column.
  - Made the column `tipo_jornada` on table `AccionPersonal` required. This step will fail if there are existing NULL values in that column.
  - Made the column `descripcion_larga` on table `Asistencia` required. This step will fail if there are existing NULL values in that column.
  - Made the column `sigla` on table `Asistencia` required. This step will fail if there are existing NULL values in that column.
  - Made the column `descripcion_corta` on table `Banco` required. This step will fail if there are existing NULL values in that column.
  - Made the column `descripcion_larga` on table `Banco` required. This step will fail if there are existing NULL values in that column.
  - Made the column `fecha` on table `Calendario` required. This step will fail if there are existing NULL values in that column.
  - Made the column `p_ano` on table `Calendario` required. This step will fail if there are existing NULL values in that column.
  - Made the column `p_mes` on table `Calendario` required. This step will fail if there are existing NULL values in that column.
  - Made the column `periodo_pago_ins` on table `Calendario` required. This step will fail if there are existing NULL values in that column.
  - Made the column `periodo_pago_planilla` on table `Calendario` required. This step will fail if there are existing NULL values in that column.
  - Made the column `semana` on table `Calendario` required. This step will fail if there are existing NULL values in that column.
  - Made the column `tipo_pago` on table `Calendario` required. This step will fail if there are existing NULL values in that column.
  - Made the column `lugar` on table `DatosEmpresa` required. This step will fail if there are existing NULL values in that column.
  - Made the column `personafirmacartas` on table `DatosEmpresa` required. This step will fail if there are existing NULL values in that column.
  - Made the column `puestopersonafc` on table `DatosEmpresa` required. This step will fail if there are existing NULL values in that column.
  - Made the column `codigo_empleado` on table `Empleado` required. This step will fail if there are existing NULL values in that column.
  - Made the column `cuenta_bancaria` on table `Empleado` required. This step will fail if there are existing NULL values in that column.
  - Made the column `desempeno` on table `Empleado` required. This step will fail if there are existing NULL values in that column.
  - Made the column `fecha_ingreso` on table `Empleado` required. This step will fail if there are existing NULL values in that column.
  - Made the column `fecha_salida_esperada` on table `Empleado` required. This step will fail if there are existing NULL values in that column.
  - Made the column `forma_de_pago` on table `Empleado` required. This step will fail if there are existing NULL values in that column.
  - Made the column `tipo_contrato` on table `Empleado` required. This step will fail if there are existing NULL values in that column.
  - Made the column `banco_idbanco` on table `Empleado` required. This step will fail if there are existing NULL values in that column.
  - Made the column `poliza_numero_poliza` on table `Empleado` required. This step will fail if there are existing NULL values in that column.
  - Made the column `unidad_pago` on table `Empleado` required. This step will fail if there are existing NULL values in that column.
  - Made the column `tipo_jornada` on table `Empleado` required. This step will fail if there are existing NULL values in that column.
  - Made the column `descripcion_corta` on table `EstadoCivil` required. This step will fail if there are existing NULL values in that column.
  - Made the column `descripcion_larga` on table `EstadoCivil` required. This step will fail if there are existing NULL values in that column.
  - Made the column `rangotiempo` on table `ExtremosLaborales` required. This step will fail if there are existing NULL values in that column.
  - Made the column `estado` on table `Identificacion` required. This step will fail if there are existing NULL values in that column.
  - Made the column `tipo_identificacion` on table `Identificacion` required. This step will fail if there are existing NULL values in that column.
  - Made the column `estado` on table `Nacionalidad` required. This step will fail if there are existing NULL values in that column.
  - Made the column `nacionalidad` on table `Nacionalidad` required. This step will fail if there are existing NULL values in that column.
  - Made the column `pais` on table `Nacionalidad` required. This step will fail if there are existing NULL values in that column.
  - Made the column `fechafinal` on table `PeriodoPago` required. This step will fail if there are existing NULL values in that column.
  - Made the column `fechainicio` on table `PeriodoPago` required. This step will fail if there are existing NULL values in that column.
  - Made the column `apellido1` on table `Persona` required. This step will fail if there are existing NULL values in that column.
  - Made the column `apellido2` on table `Persona` required. This step will fail if there are existing NULL values in that column.
  - Made the column `condicion` on table `Persona` required. This step will fail if there are existing NULL values in that column.
  - Made the column `genero` on table `Persona` required. This step will fail if there are existing NULL values in that column.
  - Made the column `nombre1` on table `Persona` required. This step will fail if there are existing NULL values in that column.
  - Made the column `nombre_completo` on table `Persona` required. This step will fail if there are existing NULL values in that column.
  - Made the column `estado_civil_idestado_civil1` on table `Persona` required. This step will fail if there are existing NULL values in that column.
  - Made the column `nacionalidad_id_nacionalidad` on table `Persona` required. This step will fail if there are existing NULL values in that column.
  - Made the column `institucion_emite` on table `Poliza` required. This step will fail if there are existing NULL values in that column.
  - Made the column `descripcion` on table `Poliza` required. This step will fail if there are existing NULL values in that column.
  - Made the column `proyecto` on table `Proyecto` required. This step will fail if there are existing NULL values in that column.
  - Made the column `estado` on table `Puesto` required. This step will fail if there are existing NULL values in that column.
  - Made the column `descripcion_larga` on table `Terminacion` required. This step will fail if there are existing NULL values in that column.
  - Made the column `nombre` on table `Usuario` required. This step will fail if there are existing NULL values in that column.
  - Made the column `perfil` on table `Usuario` required. This step will fail if there are existing NULL values in that column.

*/
-- DropForeignKey
ALTER TABLE `AccionPersonal` DROP FOREIGN KEY `AccionPersonal_banco_idbanco_fkey`;

-- DropForeignKey
ALTER TABLE `AccionPersonal` DROP FOREIGN KEY `AccionPersonal_poliza_numero_poliza_fkey`;

-- DropForeignKey
ALTER TABLE `AccionPersonal` DROP FOREIGN KEY `AccionPersonal_proyecto_presupuesto_fkey`;

-- DropForeignKey
ALTER TABLE `AccionPersonal` DROP FOREIGN KEY `AccionPersonal_puesto_idpuesto_fkey`;

-- DropForeignKey
ALTER TABLE `Empleado` DROP FOREIGN KEY `Empleado_banco_idbanco_fkey`;

-- DropForeignKey
ALTER TABLE `Empleado` DROP FOREIGN KEY `Empleado_poliza_numero_poliza_fkey`;

-- DropForeignKey
ALTER TABLE `Persona` DROP FOREIGN KEY `Persona_estado_civil_idestado_civil1_fkey`;

-- DropForeignKey
ALTER TABLE `Persona` DROP FOREIGN KEY `Persona_nacionalidad_id_nacionalidad_fkey`;

-- AlterTable
ALTER TABLE `AccionPersonal` MODIFY `codigo_empleado` VARCHAR(191) NOT NULL,
    MODIFY `cuenta_bancaria` VARCHAR(191) NOT NULL,
    MODIFY `desempeno` VARCHAR(191) NOT NULL,
    MODIFY `fechacambio` DATETIME(3) NOT NULL,
    MODIFY `fecha_exclusion` DATETIME(3) NOT NULL,
    MODIFY `fecha_inclusion` DATETIME(3) NOT NULL,
    MODIFY `fecha_ingreso` DATETIME(3) NOT NULL,
    MODIFY `fecha_salida` DATETIME(3) NOT NULL,
    MODIFY `fecha_salida_esperada` DATETIME(3) NOT NULL,
    MODIFY `forma_de_pago` INTEGER NOT NULL,
    MODIFY `funcion` VARCHAR(191) NOT NULL,
    MODIFY `numero_transaccion` VARCHAR(191) NOT NULL,
    MODIFY `observaciones` VARCHAR(191) NOT NULL,
    MODIFY `tipoaccionpersonal` VARCHAR(191) NOT NULL,
    MODIFY `tipo_contrato` VARCHAR(191) NOT NULL,
    MODIFY `banco_idbanco` INTEGER NOT NULL,
    MODIFY `poliza_numero_poliza` VARCHAR(191) NOT NULL,
    MODIFY `proyecto_presupuesto` INTEGER NOT NULL,
    MODIFY `puesto_idpuesto` INTEGER NOT NULL,
    MODIFY `tipo_jornada` INTEGER NOT NULL;

-- AlterTable
ALTER TABLE `Asistencia` MODIFY `descripcion_larga` VARCHAR(191) NOT NULL,
    MODIFY `sigla` VARCHAR(191) NOT NULL;

-- AlterTable
ALTER TABLE `Banco` MODIFY `descripcion_corta` VARCHAR(191) NOT NULL,
    MODIFY `descripcion_larga` VARCHAR(191) NOT NULL;

-- AlterTable
ALTER TABLE `Calendario` MODIFY `fecha` DATETIME(3) NOT NULL,
    MODIFY `p_ano` VARCHAR(191) NOT NULL,
    MODIFY `p_mes` VARCHAR(191) NOT NULL,
    MODIFY `periodo_pago_ins` VARCHAR(191) NOT NULL,
    MODIFY `periodo_pago_planilla` VARCHAR(191) NOT NULL,
    MODIFY `semana` VARCHAR(191) NOT NULL,
    MODIFY `tipo_pago` VARCHAR(191) NOT NULL;

-- AlterTable
ALTER TABLE `DatosEmpresa` MODIFY `lugar` VARCHAR(191) NOT NULL,
    MODIFY `personafirmacartas` VARCHAR(191) NOT NULL,
    MODIFY `puestopersonafc` VARCHAR(191) NOT NULL;

-- AlterTable
ALTER TABLE `Empleado` MODIFY `codigo_empleado` VARCHAR(191) NOT NULL,
    MODIFY `cuenta_bancaria` VARCHAR(191) NOT NULL,
    MODIFY `desempeno` VARCHAR(191) NOT NULL,
    MODIFY `fecha_ingreso` DATETIME(3) NOT NULL,
    MODIFY `fecha_salida_esperada` DATETIME(3) NOT NULL,
    MODIFY `forma_de_pago` INTEGER NOT NULL,
    MODIFY `tipo_contrato` VARCHAR(191) NOT NULL,
    MODIFY `banco_idbanco` INTEGER NOT NULL,
    MODIFY `poliza_numero_poliza` VARCHAR(191) NOT NULL,
    MODIFY `unidad_pago` INTEGER NOT NULL,
    MODIFY `tipo_jornada` INTEGER NOT NULL;

-- AlterTable
ALTER TABLE `EstadoCivil` MODIFY `descripcion_corta` VARCHAR(191) NOT NULL,
    MODIFY `descripcion_larga` VARCHAR(191) NOT NULL;

-- AlterTable
ALTER TABLE `ExtremosLaborales` MODIFY `rangotiempo` VARCHAR(191) NOT NULL;

-- AlterTable
ALTER TABLE `Identificacion` MODIFY `estado` BOOLEAN NOT NULL,
    MODIFY `tipo_identificacion` VARCHAR(191) NOT NULL;

-- AlterTable
ALTER TABLE `Nacionalidad` MODIFY `estado` BOOLEAN NOT NULL,
    MODIFY `nacionalidad` VARCHAR(191) NOT NULL,
    MODIFY `pais` VARCHAR(191) NOT NULL;

-- AlterTable
ALTER TABLE `PeriodoPago` MODIFY `fechafinal` DATETIME(3) NOT NULL,
    MODIFY `fechainicio` DATETIME(3) NOT NULL;

-- AlterTable
ALTER TABLE `Persona` MODIFY `apellido1` VARCHAR(191) NOT NULL,
    MODIFY `apellido2` VARCHAR(191) NOT NULL,
    MODIFY `condicion` VARCHAR(191) NOT NULL,
    MODIFY `genero` VARCHAR(191) NOT NULL,
    MODIFY `nombre1` VARCHAR(191) NOT NULL,
    MODIFY `nombre_completo` VARCHAR(191) NOT NULL,
    MODIFY `estado_civil_idestado_civil1` INTEGER NOT NULL,
    MODIFY `nacionalidad_id_nacionalidad` INTEGER NOT NULL;

-- AlterTable
ALTER TABLE `Poliza` MODIFY `institucion_emite` VARCHAR(191) NOT NULL,
    MODIFY `descripcion` VARCHAR(191) NOT NULL;

-- AlterTable
ALTER TABLE `Proyecto` MODIFY `proyecto` VARCHAR(191) NOT NULL;

-- AlterTable
ALTER TABLE `Puesto` MODIFY `estado` BOOLEAN NOT NULL;

-- AlterTable
ALTER TABLE `Terminacion` MODIFY `descripcion_larga` VARCHAR(191) NOT NULL;

-- AlterTable
ALTER TABLE `Usuario` MODIFY `nombre` VARCHAR(191) NOT NULL,
    MODIFY `perfil` VARCHAR(191) NOT NULL;

-- AddForeignKey
ALTER TABLE `AccionPersonal` ADD CONSTRAINT `AccionPersonal_poliza_numero_poliza_fkey` FOREIGN KEY (`poliza_numero_poliza`) REFERENCES `Poliza`(`numero_poliza`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `AccionPersonal` ADD CONSTRAINT `AccionPersonal_proyecto_presupuesto_fkey` FOREIGN KEY (`proyecto_presupuesto`) REFERENCES `Proyecto`(`presupuesto`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `AccionPersonal` ADD CONSTRAINT `AccionPersonal_puesto_idpuesto_fkey` FOREIGN KEY (`puesto_idpuesto`) REFERENCES `Puesto`(`idpuesto`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `AccionPersonal` ADD CONSTRAINT `AccionPersonal_banco_idbanco_fkey` FOREIGN KEY (`banco_idbanco`) REFERENCES `Banco`(`idbanco`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Persona` ADD CONSTRAINT `Persona_nacionalidad_id_nacionalidad_fkey` FOREIGN KEY (`nacionalidad_id_nacionalidad`) REFERENCES `Nacionalidad`(`id_nacionalidad`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Persona` ADD CONSTRAINT `Persona_estado_civil_idestado_civil1_fkey` FOREIGN KEY (`estado_civil_idestado_civil1`) REFERENCES `EstadoCivil`(`idestado_civil`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Empleado` ADD CONSTRAINT `Empleado_banco_idbanco_fkey` FOREIGN KEY (`banco_idbanco`) REFERENCES `Banco`(`idbanco`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Empleado` ADD CONSTRAINT `Empleado_poliza_numero_poliza_fkey` FOREIGN KEY (`poliza_numero_poliza`) REFERENCES `Poliza`(`numero_poliza`) ON DELETE RESTRICT ON UPDATE CASCADE;
