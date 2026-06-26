import knexMev from "@src/config/knexMev";
import * as utils from "@src/utils/utils";
import moment from "moment";

export const getByFiltros = async (params: TipoExpediente) => {
  let query = knexMev(`tipos_expedientes as te`)
    .select()
    .whereNull("deletedAt");

  if (params.id) {
    query.where("te.id", params.id);
  }
  return await query;
};

export const remove = async (params: any) => {
  params.deletedAt = moment(new Date()).format("YYYY-MM-DD");
  const id = await utils.save(params, "tipos_expedientes");
  return id;
};

export const save = async (input: InputTipoExpediente): Promise<number> => {
  console.log("🚀 ~ save ~ input:", input);
  const id = await utils.save(input, "tipos_expedientes");
  return id;
};
