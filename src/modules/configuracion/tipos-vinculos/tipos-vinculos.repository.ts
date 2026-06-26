import knexMev from "@src/config/knexMev";
import * as utils from "@src/utils/utils";
import moment from "moment";

export const getByFiltros = async (params: TipoVinculo) => {
  let query = knexMev(`tipos_vinculos as tv`).select().whereNull("deletedAt");

  if (params.id) {
    query.where("tv.id", params.id);
  }
  if (params.descripcion) {
    query.where("tv.descripcion", params.descripcion);
  }
  return await query;
};

export const remove = async (params: any) => {
  params.deletedAt = moment(new Date()).format("YYYY-MM-DD");
  const id = await utils.save(params, "tipos_vinculos");
  return id;
};

export const save = async (input: InputTipoVinculo): Promise<number> => {
  console.log("🚀 ~ save ~ input:", input);
  const id = await utils.save(input, "tipos_vinculos");
  return id;
};
