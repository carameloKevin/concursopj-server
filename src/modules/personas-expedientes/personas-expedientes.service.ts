import { AppError } from "@src/middlewares/AppError";
import * as repository from "./personas-expedientes.repository";
import * as tiposVinculosService from "@src/modules/configuracion/tipos-vinculos/tipos-vinculos.service";

export const getByFiltros = async (params: FiltrosPersonaExpediente) => {
  const result = await repository.getByFiltros(params);
  return result;
};

export const save = async (input: InputPersonaExpediente): Promise<number> => {
  if (!input.crearExpediente) {
    const vinculoActor: TipoVinculo = (
      await tiposVinculosService.getByFiltros({ descripcion: "ACTOR" })
    )?.[0];

    if (input.idTipoVinculo === vinculoActor.id) {
      const existeVinculoActor =
        (
          await getByFiltros({
            idExpediente: input.idExpediente,
            idTipoVinculo: vinculoActor.id,
          })
        ).length > 0;

      if (existeVinculoActor) {
        throw new AppError(
          "Ya existe una persona con el vínculo ACTOR asociada al expediente",
          404,
        );
      }
    }
  }
  const { crearExpediente, ...inputPersonaExpediente } = input;
  const result = await repository.save(inputPersonaExpediente);
  return result;
};
export const remove = async (params: any) => {
  const result = await repository.remove(params);
  return result;
};
