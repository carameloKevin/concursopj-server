import { AppError } from "@src/middlewares/AppError";
import * as repository from "./expedientes.repository";
import * as tiposVinculosService from "@src/modules/configuracion/tipos-vinculos/tipos-vinculos.service";
import * as personasExpedienteService from "@src/modules/personas-expedientes/personas-expedientes.service";

export const getByFiltros = async (params: FiltrosExpediente) => {
  const result = await repository.getByFiltros(params);
  return result;
};

export const getEstadisticas = async () => {
  const result = await repository.getEstadisticasAnioCiudadFuero();
  return result;
};

export const save = async (input: InputExpediente): Promise<any> => {
  const expediente = (
    await getByFiltros({
      idOrganismo: input.idOrganismo,
      idTipoExpediente: input.idTipoExpediente,
      numero: input.numero,
      anio: input.anio,
    })
  )?.[0];

  if (expediente && input.id !== expediente.id) {
    throw new AppError("Ya existe el expediente", 404);
  }

  const { idPersona, ...inputExpediente } = input;
  const idExpediente = await repository.save(inputExpediente);

  if (!input.id) {
    const vinculoActor: TipoVinculo = (
      await tiposVinculosService.getByFiltros({ descripcion: "ACTOR" })
    )?.[0];
    await personasExpedienteService.save({
      crearExpediente: true,
      idExpediente,
      idPersona,
      idTipoVinculo: vinculoActor.id,
    });
  }

  return idExpediente;
};
export const remove = async (params: any) => {
  const result = await repository.remove(params);
  return result;
};
