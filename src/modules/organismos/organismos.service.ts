import { AppError } from "@src/middlewares/AppError";
import * as repository from "./organismos.repository";
import * as ciudadesService from "@src/modules/configuracion/ciudades/ciudad.service";
import * as fuerosService from "@src/modules/configuracion/fueros/fuero.service";

export const getByFiltros = async (params: FiltrosOrganismo) => {
  const result = await repository.getByFiltros(params);
  return result;
};

export const save = async (input: InputOrganismo): Promise<number> => {
  let codigo: string = "J";

  const codigoCiudad = (
    await ciudadesService.getByFiltros({ id: input.idCiudad })
  )?.[0]?.codigo;
  if (!codigoCiudad) {
    throw new AppError(`No existe ciudad con id: ${input.idCiudad}`, 404);
  }

  const codigoFuero = (
    await fuerosService.getByFiltros({ id: input.idFuero })
  )?.[0]?.codigo;
  if (!codigoFuero) {
    throw new AppError(`No existe fuero con id: ${input.idFuero}`, 404);
  }

  codigo += codigoCiudad + codigoFuero;

  const organismo = (await getByFiltros({ codigo }))?.[0];
  if (organismo && input.id !== organismo.id) {
    throw new AppError(`Ya existe un organismo con el código: ${codigo}`, 404);
  }

  const result = await repository.save({
    ...input,
    codigo,
  });
  return result;
};
export const remove = async (params: any) => {
  const result = await repository.remove(params);
  return result;
};
