import knexMev from "@src/config/knexMev";
import * as utils from "@src/utils/utils";
import moment from "moment";

export const getByFiltros = async (params: FiltrosPersona) => {
  let query = knexMev(`personas as pe`).select().whereNull("pe.deletedAt");
  if (params.id) {
    query.where("pe.id", params.id);
  }
  if (params.dni) {
    query.where("pe.dni", params.dni);
  }
  if (params.apellido) {
    query.where("pe.apellido", "like", `%${params.apellido}%`);
  }
  if (params.nombre) {
    query.where("pe.nombre", "like", `%${params.nombre}%`);
  }
  return await query;
};

export const save = async (input: InputPersona): Promise<number> => {
  console.log("🚀 ~ save ~ input:", input);
  const id = await utils.save(input, "personas");
  return id;
};

export const remove = async (params: any) => {
  params.deletedAt = moment(new Date()).format("YYYY-MM-DD");
  const id = await utils.save(params, "personas");
  return id;
};
