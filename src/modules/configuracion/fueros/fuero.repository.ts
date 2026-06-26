import knexMev from "@src/config/knexMev";
import * as utils from "@src/utils/utils";
import moment from "moment";

export const getByFiltros = async (params: Fuero) => {
  let query = knexMev(`fueros as f`).select().whereNull("deletedAt");

  if (params.id) {
    query.where("f.id", params.id);
  }
  return await query;
};

export const remove = async (params: any) => {
  params.deletedAt = moment(new Date()).format("YYYY-MM-DD");
  const id = await utils.save(params, "fueros");
  return id;
};

export const save = async (input: InputFuero): Promise<number> => {
  console.log("🚀 ~ save ~ input:", input);
  const id = await utils.save(input, "fueros");
  return id;
};
