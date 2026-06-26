import knexMev from "@src/config/knexMev";
import * as utils from "@src/utils/utils";
import moment from "moment";

export const getByFiltros = async (params: FiltrosExpediente) => {
  let query = knexMev(`expedientes as e`)
    .select(
      "e.*",
      "te.nombre as tipo",
      "c.nombre as nombreCiudad",
      knexMev.raw(
        `CONCAT(o.codigo, ' ', te.nombre, ' ', e.numero, '/', e.anio) as claveExpediente`,
      ),
    )
    .whereNull("e.deletedAt")
    .join(`organismos as o`, "o.id", "e.idOrganismo")
    .join(`tipos_expedientes as te`, "te.id", "e.idTipoExpediente")
    .join(`ciudades as c`, "c.id", "e.idCiudad");

  if (params.id) {
    query.where("e.id", params.id);
  }
  if (params.idOrganismo) {
    query.where("e.idOrganismo", params.idOrganismo);
  }
  if (params.idTipoExpediente) {
    query.where("e.idTipoExpediente", params.idTipoExpediente);
  }
  if (params.numero) {
    query.where("e.numero", params.numero);
  }
  if (params.anio) {
    query.where("e.anio", params.anio);
  }
  if (params.caratula) {
    query.where("e.caratula", "like", `%${params.caratula}%`);
  }
  if (params.idPersona) {
    query
      .join(`personas_expedientes as pe`, "pe.idExpediente", "e.id")
      .where("pe.idPersona", params.idPersona);
  }
  return await query;
};

export const getEstadisticasAnioCiudadFuero = async () => {
  let query = knexMev("expedientes as e")
    .select([
      "e.anio as anio",
      "c.nombre as ciudad",
      "f.nombre as fuero",
      knexMev.raw("COUNT(e.id) as cantidadExpedientes"),
    ])
    .join("organismos as o", "o.id", "e.idOrganismo")
    .join("ciudades as c", "c.id", "o.idCiudad")
    .join("fueros as f", "f.id", "o.idFuero")
    .groupBy(["e.anio", "c.id", "f.id"])
    .orderBy([
      { column: "anio", order: "asc" },
      { column: "ciudad", order: "asc" },
      { column: "fuero", order: "asc" },
    ]);

  return await query;
};

export const save = async (input: InputExpediente): Promise<number> => {
  console.log("🚀 ~ save ~ input:", input);
  const id = await utils.save(input, "expedientes");
  return id;
};

export const remove = async (params: any) => {
  params.deletedAt = moment(new Date()).format("YYYY-MM-DD");
  const id = await utils.save(params, "expedientes");
  return id;
};
