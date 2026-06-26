import knexMev from "@src/config/knexMev";
import * as utils from "@src/utils/utils";
import moment from "moment";

export const getByFiltros = async (params: FiltrosOrganismo) => {
  let query = knexMev(`organismos as o`)
    .select("o.*", "c.nombre as nombreCiudad", "f.nombre as nombreFuero")
    .whereNull("o.deletedAt")
    .join(`ciudades as c`, "c.id", "o.idCiudad")
    .join(`fueros as f`, "f.id", "o.idFuero");

  if (params.id) {
    query.where("o.id", params.id);
  }
  if (params.codigo) {
    query.where("o.codigo", params.codigo);
  }
  if (params.titulo) {
    query.where("o.titulo", "like", `%${params.titulo}%`);
  }
  if (params.nombre) {
    query.where("o.nombre", "like", `%${params.nombre}%`);
  }
  if (params.idCiudad) {
    query.where("o.idCiudad", params.idCiudad);
  }
  if (params.idFuero) {
    query.where("o.idFuero", params.idFuero);
  }
  return await query;
};

export const save = async (input: InputOrganismo): Promise<number> => {
  console.log("🚀 ~ save ~ input:", input);
  const id = await utils.save(input, "organismos");
  return id;
};

export const remove = async (params: any) => {
  params.deletedAt = moment(new Date()).format("YYYY-MM-DD");
  const id = await utils.save(params, "organismos");
  return id;
};
