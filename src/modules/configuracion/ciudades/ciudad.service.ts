import { AppError } from "@src/middlewares/AppError";
import * as repository from "./ciudad.repository";

export const getByFiltros = async (params: Ciudad) => {
  const result = await repository.getByFiltros(params);
  return result;
};

export const save = async (input: InputCiudad): Promise<number> => {
  const ciudad = (await getByFiltros({ codigo: input.codigo }))[0];
  if (ciudad && input.id !== ciudad.id) {
    throw new AppError("Ya existe una ciudad con código: " + input.codigo, 400);
  }

  const result = await repository.save(input);
  return result;
};

export const remove = async (params: any) => {
  const result = await repository.remove(params);
  return result;
};
