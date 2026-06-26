import knexMev from "@src/config/knexMev";
import * as utils from "@src/utils/utils";
import moment from "moment";

export const getByFiltros = async (params: FiltrosPersonaExpediente) => {
  let query = knexMev(`personas_expedientes as pe`)
    .select(
      "pe.id",
      "pe.idExpediente",
      "p.id as idPersona",
      "p.nombre",
      "p.apellido",
      "p.dni",
      "tv.descripcion as nombreVinculo",
    )
    .join(`personas as p`, "p.id", "pe.idPersona")
    .join(`tipos_vinculos as tv`, "tv.id", "pe.idTipoVinculo")
    .whereNull("pe.deletedAt")
    .whereNull("p.deletedAt")
    .whereNull("tv.deletedAt");
  if (params.id) {
    query.where("pe.id", params.id);
  }
  if (params.idExpediente) {
    query.where("pe.idExpediente", params.idExpediente);
  }
  if (params.idPersona) {
    query.where("pe.idPersona", params.idPersona);
  }
  if (params.idTipoVinculo) {
    query.where("pe.idTipoVinculo", params.idTipoVinculo);
  }
  return await query;
};

export const save = async (input: InputPersonaExpediente): Promise<number> => {
  console.log("🚀 ~ save ~ input:", input);
  const id = await utils.save(input, "personas_expedientes");
  return id;
};

export const remove = async (params: any) => {
  params.deletedAt = moment(new Date()).format("YYYY-MM-DD");
  const id = await utils.save(params, "personas_expedientes");
  return id;
};
