import { AppError } from "@src/middlewares/AppError";
import * as repository from "./persona.repository";

export const getByFiltros = async (params: FiltrosPersona) => {
  const result = await repository.getByFiltros(params);
  return result;
};

export const save = async (input: InputPersona): Promise<number> => {
  const persona = (await getByFiltros({ dni: input.dni }))?.[0];

  if (persona && input.id != persona.id) {
    throw new AppError(`Ya existe una persona con dni: ${input.dni}`, 400);
  }

  const result = await repository.save(input);
  return result;
};
export const remove = async (params: any) => {
  const result = await repository.remove(params);
  return result;
};
