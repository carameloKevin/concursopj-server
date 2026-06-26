import * as repository from "./tipos-expedientes.repository";

export const getByFiltros = async (params: TipoExpediente) => {
  const result = await repository.getByFiltros(params);
  return result;
};

export const save = async (input: InputTipoExpediente): Promise<number> => {
  const result = await repository.save(input);
  return result;
};

export const remove = async (params: any) => {
  const result = await repository.remove(params);
  return result;
};
