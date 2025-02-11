import { registro_pagos_interfase } from "@/modelos/modelos";
import { CRUD_Type } from "./tipos";
import {
  calcularDiferenciaEnHoras,
  convertirAHoraCompleta,
} from "@/scripts/tools";

export const guardarRegistroPagos = async (
  registro_pagos: registro_pagos_interfase,
): Promise<CRUD_Type> => {
  try {
    const hora_inicio1_date = convertirAHoraCompleta(
      registro_pagos.fecha1,
      registro_pagos.horaInicio1,
    );
    const hora_inicio2_date = convertirAHoraCompleta(
      registro_pagos.fecha2,
      registro_pagos.horaInicio2,
    );
    const hora_inicio3_date = convertirAHoraCompleta(
      registro_pagos.fecha3,
      registro_pagos.horaInicio3,
    );
    const hora_inicio4_date = convertirAHoraCompleta(
      registro_pagos.fecha4,
      registro_pagos.horaInicio4,
    );
    const hora_inicio5_date = convertirAHoraCompleta(
      registro_pagos.fecha5,
      registro_pagos.horaInicio5,
    );
    const hora_inicio6_date = convertirAHoraCompleta(
      registro_pagos.fecha6,
      registro_pagos.horaInicio6,
    );
    const hora_inicio7_date = convertirAHoraCompleta(
      registro_pagos.fecha7,
      registro_pagos.horaInicio7,
    );

    const hora_final1_date = convertirAHoraCompleta(
      registro_pagos.fecha1,
      registro_pagos.horaFinal1,
    );
    const hora_final2_date = convertirAHoraCompleta(
      registro_pagos.fecha2,
      registro_pagos.horaFinal2,
    );
    const hora_final3_date = convertirAHoraCompleta(
      registro_pagos.fecha3,
      registro_pagos.horaFinal3,
    );
    const hora_final4_date = convertirAHoraCompleta(
      registro_pagos.fecha4,
      registro_pagos.horaFinal4,
    );
    const hora_final5_date = convertirAHoraCompleta(
      registro_pagos.fecha5,
      registro_pagos.horaFinal5,
    );
    const hora_final6_date = convertirAHoraCompleta(
      registro_pagos.fecha6,
      registro_pagos.horaFinal6,
    );
    const hora_final7_date = convertirAHoraCompleta(
      registro_pagos.fecha7,
      registro_pagos.horaFinal7,
    );

    const newRegistroPagos = { ...registro_pagos };

    newRegistroPagos.horaInicio1_date = hora_inicio1_date;
    newRegistroPagos.horaInicio2_date = hora_inicio2_date;
    newRegistroPagos.horaInicio3_date = hora_inicio3_date;
    newRegistroPagos.horaInicio4_date = hora_inicio4_date;
    newRegistroPagos.horaInicio5_date = hora_inicio5_date;
    newRegistroPagos.horaInicio6_date = hora_inicio6_date;
    newRegistroPagos.horaInicio7_date = hora_inicio7_date;

    newRegistroPagos.horaFinal1_date = hora_final1_date;
    newRegistroPagos.horaFinal2_date = hora_final2_date;
    newRegistroPagos.horaFinal3_date = hora_final3_date;
    newRegistroPagos.horaFinal4_date = hora_final4_date;
    newRegistroPagos.horaFinal5_date = hora_final5_date;
    newRegistroPagos.horaFinal6_date = hora_final6_date;
    newRegistroPagos.horaFinal7_date = hora_final7_date;

    newRegistroPagos.horas_ordinarias1 =
      calcularDiferenciaEnHoras(hora_inicio1_date, hora_final1_date) -
      newRegistroPagos.alumerzo1;
    newRegistroPagos.horas_ordinarias2 =
      calcularDiferenciaEnHoras(hora_inicio2_date, hora_final2_date) -
      newRegistroPagos.alumerzo2;
    newRegistroPagos.horas_ordinarias3 =
      calcularDiferenciaEnHoras(hora_inicio3_date, hora_final3_date) -
      newRegistroPagos.alumerzo3;
    newRegistroPagos.horas_ordinarias4 =
      calcularDiferenciaEnHoras(hora_inicio4_date, hora_final4_date) -
      newRegistroPagos.alumerzo4;
    newRegistroPagos.horas_ordinarias5 =
      calcularDiferenciaEnHoras(hora_inicio5_date, hora_final5_date) -
      newRegistroPagos.alumerzo5;
    newRegistroPagos.horas_ordinarias6 =
      calcularDiferenciaEnHoras(hora_inicio6_date, hora_final6_date) -
      newRegistroPagos.alumerzo6;
    newRegistroPagos.horas_ordinarias7 =
      calcularDiferenciaEnHoras(hora_inicio7_date, hora_final7_date) -
      newRegistroPagos.alumerzo7;

    newRegistroPagos.horas_extras1 = 0;
    newRegistroPagos.horas_extras2 = 0;
    newRegistroPagos.horas_extras3 = 0;
    newRegistroPagos.horas_extras4 = 0;
    newRegistroPagos.horas_extras5 = 0;
    newRegistroPagos.horas_extras6 = 0;
    newRegistroPagos.horas_extras7 = 0;

    const response = await fetch("/api/registro_pagos", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newRegistroPagos),
    });

    if (response.ok) {
      return CRUD_Type.OK;
    } else {
      if (response.status == 409) {
        return CRUD_Type.DUPLICATE;
      } else {
        return CRUD_Type.ERROR;
      }
    }
  } catch {
    return CRUD_Type.ERROR;
  }
};
