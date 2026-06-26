import moment from "moment";
import dbMev from "../config/knexMev";

const knexMev = dbMev;
async function setupAndUseDatabase() {
  try {
    const alreadyInitialized = await knexMev.schema.hasTable("personas");
    if (alreadyInitialized) {
      console.log("Database already initialized, skipping setup.");
      return;
    }

    // Create tables
    interface Persona {
      id?: number;
      dni?: string;
      apellido: string;
      nombre: string;
    }
    interface Expediente {
      id?: number;
      idOrganismo: number;
      idTipoExpediente: number;
      numero: string;
      anio: string;
      caratula: string;
      ciudad: string;
    }
    interface Ciudad {
      id?: number;
      nombre: string;
      codigo: string;
    }
    interface Fuero {
      id?: number;
      nombre: string;
      codigo: string;
    }
    interface TipoExpediente {
      id?: number;
      nombre: string;
      codigo: string;
    }
    interface Organismo {
      id?: number;
      codigo: string;
      nombre: string;
      titulo: string;
      ciudad: string;
      fuero: string;
    }
    interface TipoVinculo {
      id: number;
      descripcion: string;
    }

    interface PersonaExpediente {
      id?: number;
      idExpediente: number;
      idPersona: string;
      idTipoVinculo: string;
    }

    await knexMev.schema.createTable("personas", (table) => {
      table.increments("id").primary().notNullable();
      table.string("dni").notNullable();
      table.string("nombre");
      table.string("apellido");
      table
        .date("createdAt")
        .notNullable()
        .defaultTo(moment(new Date()).format("YYYY-MM-DD"));
      table.string("updatedAt");
      table.string("deletedAt");
    });

    await knexMev.schema.createTable("ciudades", (table) => {
      table.increments("id").primary().notNullable();
      table.string("nombre").notNullable();
      table.string("codigo").notNullable();
      table
        .date("createdAt")
        .notNullable()
        .defaultTo(moment(new Date()).format("YYYY-MM-DD"));
      table.string("updatedAt");
      table.string("deletedAt");
    });

    await knexMev.schema.createTable("fueros", (table) => {
      table.increments("id").primary().notNullable();
      table.string("nombre").unique().notNullable();
      table.string("codigo").unique().notNullable();
      table
        .date("createdAt")
        .notNullable()
        .defaultTo(moment(new Date()).format("YYYY-MM-DD"));
      table.string("updatedAt");
      table.string("deletedAt");
    });

    await knexMev.schema.createTable("organismos", (table) => {
      table.increments("id").primary().notNullable();
      table.string("codigo").notNullable();
      table.string("nombre").notNullable();
      table.string("titulo");
      table
        .bigint("idCiudad")
        .notNullable()
        .references("id")
        .inTable("ciudades");
      table.bigint("idFuero").notNullable().references("id").inTable("fueros");
      table
        .date("createdAt")
        .notNullable()
        .defaultTo(moment(new Date()).format("YYYY-MM-DD"));
      table.string("updatedAt");
      table.string("deletedAt");
    });

    await knexMev.schema.createTable("tipos_expedientes", (table) => {
      table.increments("id").primary().notNullable();
      table.string("nombre").notNullable();
      table
        .date("createdAt")
        .notNullable()
        .defaultTo(moment(new Date()).format("YYYY-MM-DD"));
      table.string("updatedAt");
      table.string("deletedAt");
    });

    await knexMev.schema.createTable("expedientes", (table) => {
      table.increments("id").primary().notNullable();
      table
        .bigint("idOrganismo")
        .notNullable()
        .references("id")
        .inTable("organismos");
      table
        .bigint("idTipoExpediente")
        .notNullable()
        .references("id")
        .inTable("tipos_expedientes");
      table.string("numero").notNullable();
      table.string("anio").notNullable();
      table.string("caratula").notNullable();
      table
        .bigint("idCiudad")
        .notNullable()
        .references("id")
        .inTable("ciudades");
      table
        .date("createdAt")
        .notNullable()
        .defaultTo(moment(new Date()).format("YYYY-MM-DD"));
      table.string("updatedAt");
      table.string("deletedAt");
    });

    await knexMev.schema.createTable("tipos_vinculos", (table) => {
      table.increments("id").primary().notNullable();
      table.string("descripcion").unique().notNullable();
      table
        .date("createdAt")
        .notNullable()
        .defaultTo(moment(new Date()).format("YYYY-MM-DD"));
      table.string("updatedAt");
      table.string("deletedAt");
    });

    await knexMev.schema.createTable("personas_expedientes", (table) => {
      table.increments("id").primary().notNullable();
      table
        .bigint("idExpediente")
        .notNullable()
        .references("id")
        .inTable("expedientes");
      table
        .bigint("idPersona")
        .notNullable()
        .references("id")
        .inTable("personas");
      table
        .bigint("idTipoVinculo")
        .notNullable()
        .references("id")
        .inTable("tipos_vinculos");
      table
        .date("createdAt")
        .notNullable()
        .defaultTo(moment(new Date()).format("YYYY-MM-DD"));
      table.string("updatedAt");
      table.string("deletedAt");
    });

    // Insert data
    await knexMev("personas").insert([
      { dni: "25147893", nombre: "Alejandro", apellido: "Gutiérrez" },
      { dni: "36789456", nombre: "Camila", apellido: "Restrepo" },
      { dni: "41890234", nombre: "Ignacio", apellido: "Blanco" },
      { dni: "29356178", nombre: "Sofía", apellido: "Delgado" },
      { dni: "33452109", nombre: "Javier", apellido: "Quintero" },
      { dni: "38210456", nombre: "Elena", apellido: "Navarro" },
      { dni: "27654318", nombre: "Tomás", apellido: "Aguilar" },
      { dni: "32765432", nombre: "Beatriz", apellido: "Campos" },
      { dni: "34109876", nombre: "Paula", apellido: "Mendoza" },
      { dni: "39123456", nombre: "Nicolás", apellido: "Suárez" },
      { dni: "30234567", nombre: "Florencia", apellido: "Ríos" },
      { dni: "35897654", nombre: "Franco", apellido: "Lombardi" },
    ]);

    await knexMev("ciudades").insert([
      { nombre: "Neuquén", codigo: "NQ" },
      { nombre: "Zapala", codigo: "ZA" },
      { nombre: "Junín de los Andes", codigo: "JU" },
      { nombre: "San Martín de los Andes", codigo: "SM" },
      { nombre: "Centenario", codigo: "CE" },
    ]);

    await knexMev("fueros").insert([
      { nombre: "Ejecutivos", codigo: "EJ" },
      { nombre: "Civil", codigo: "CI" },
      { nombre: "Laboral", codigo: "LA" },
      { nombre: "Familia", codigo: "FA" },
      { nombre: "Penal", codigo: "PE" },
    ]);

    await knexMev("organismos").insert([
      {
        codigo: "JNQCI",
        nombre: "Juzgado Civil N° 1 - Neuquén",
        titulo: "Dr. Ricardo Méndez",
        idCiudad: 1,
        idFuero: 2,
      },
      {
        codigo: "JNQPE",
        nombre: "Juzgado Penal N° 2 - Neuquén",
        titulo: "Dra. Silvia Roldán",
        idCiudad: 1,
        idFuero: 5,
      },
      {
        codigo: "JZALA",
        nombre: "Juzgado Laboral - Zapala",
        titulo: "Dr. Pablo Etcheverry",
        idCiudad: 2,
        idFuero: 3,
      },
      {
        codigo: "JSMLA",
        nombre: "Juzgado Laboral - San Martín de los Andes",
        titulo: "Dra. Mónica Sosa",
        idCiudad: 4,
        idFuero: 3,
      },
      {
        codigo: "JCEFA",
        nombre: "Juzgado de Familia - Centenario",
        titulo: "Dr. Andrés Villalba",
        idCiudad: 5,
        idFuero: 4,
      },
      {
        codigo: "JJUEJ",
        nombre: "Juzgado Ejecutivo - Junín de los Andes",
        titulo: "Dr. Hugo Benítez",
        idCiudad: 3,
        idFuero: 1,
      },
      {
        codigo: "JNQLA",
        nombre: "Juzgado Laboral N° 1 - Neuquén",
        titulo: "Dra. Laura Paredes",
        idCiudad: 1,
        idFuero: 3,
      },
    ]);

    await knexMev("tipos_expedientes").insert([
      { nombre: "EXD" },
      { nombre: "EXP" },
      { nombre: "EXC" },
    ]);

    await knexMev("expedientes").insert([
      // Neuquén — Civil (alto volumen)
      {
        idOrganismo: 1,
        idTipoExpediente: 1,
        numero: "2731",
        anio: "2026",
        caratula: "GUTIÉRREZ C/ RESTREPO S/ DAÑOS Y PERJUICIOS",
        idCiudad: 1,
      },
      {
        idOrganismo: 1,
        idTipoExpediente: 2,
        numero: "5028",
        anio: "2025",
        caratula: "MENDOZA S/ ADOPCIÓN PLENA",
        idCiudad: 1,
      },
      {
        idOrganismo: 1,
        idTipoExpediente: 1,
        numero: "1102",
        anio: "2024",
        caratula: "NAVARRO C/ BLANCO S/ INCUMPLIMIENTO CONTRACTUAL",
        idCiudad: 1,
      },
      {
        idOrganismo: 1,
        idTipoExpediente: 1,
        numero: "2244",
        anio: "2024",
        caratula: "AGUILAR C/ SEGUROS DEL SUR S/ DAÑOS",
        idCiudad: 1,
      },
      {
        idOrganismo: 1,
        idTipoExpediente: 1,
        numero: "3355",
        anio: "2025",
        caratula: "DELGADO C/ QUINTERO S/ DAÑOS Y PERJUICIOS",
        idCiudad: 1,
      },
      {
        idOrganismo: 1,
        idTipoExpediente: 1,
        numero: "4466",
        anio: "2025",
        caratula: "RESTREPO C/ CAMINOS NEUQUINOS S/ DAÑOS",
        idCiudad: 1,
      },
      {
        idOrganismo: 1,
        idTipoExpediente: 1,
        numero: "5577",
        anio: "2025",
        caratula: "CAMPOS C/ MENDOZA S/ COBRO DE PESOS",
        idCiudad: 1,
      },
      {
        idOrganismo: 1,
        idTipoExpediente: 1,
        numero: "6688",
        anio: "2026",
        caratula: "SUÁREZ C/ COOPERATIVA ELÉCTRICA S/ DAÑOS",
        idCiudad: 1,
      },
      {
        idOrganismo: 1,
        idTipoExpediente: 1,
        numero: "7799",
        anio: "2026",
        caratula: "RÍOS C/ TRANSPORTE URBANO S/ ACCIDENTE",
        idCiudad: 1,
      },
      // Neuquén — Penal (volumen medio-alto)
      {
        idOrganismo: 2,
        idTipoExpediente: 3,
        numero: "4156",
        anio: "2025",
        caratula: "C/ BLANCO S/ HURTO CALIFICADO",
        idCiudad: 1,
      },
      {
        idOrganismo: 2,
        idTipoExpediente: 3,
        numero: "3865",
        anio: "2024",
        caratula: "C/ LOMBARDI S/ ESTAFA",
        idCiudad: 1,
      },
      {
        idOrganismo: 2,
        idTipoExpediente: 3,
        numero: "1023",
        anio: "2024",
        caratula: "C/ GUTIÉRREZ S/ ROBO",
        idCiudad: 1,
      },
      {
        idOrganismo: 2,
        idTipoExpediente: 3,
        numero: "2034",
        anio: "2025",
        caratula: "C/ MENDOZA S/ ESTAFA",
        idCiudad: 1,
      },
      {
        idOrganismo: 2,
        idTipoExpediente: 3,
        numero: "3045",
        anio: "2026",
        caratula: "C/ BLANCO S/ LESIONES",
        idCiudad: 1,
      },
      // Neuquén — Laboral (volumen medio)
      {
        idOrganismo: 7,
        idTipoExpediente: 1,
        numero: "4101",
        anio: "2024",
        caratula: "AGUILAR C/ PETROLERA NEUQUINA S/ DESPIDO",
        idCiudad: 1,
      },
      {
        idOrganismo: 7,
        idTipoExpediente: 1,
        numero: "5202",
        anio: "2025",
        caratula: "QUINTERO C/ CONSTRUCTORA SUR S/ ACCIDENTE DE TRABAJO",
        idCiudad: 1,
      },
      {
        idOrganismo: 7,
        idTipoExpediente: 1,
        numero: "6303",
        anio: "2025",
        caratula: "NAVARRO C/ MUNICIPALIDAD S/ RECLAMO SALARIAL",
        idCiudad: 1,
      },
      {
        idOrganismo: 7,
        idTipoExpediente: 1,
        numero: "7404",
        anio: "2026",
        caratula: "DELGADO C/ HOTEL NEUQUÉN S/ DESPIDO",
        idCiudad: 1,
      },
      // Zapala — Laboral (segundo mayor volumen)
      {
        idOrganismo: 3,
        idTipoExpediente: 1,
        numero: "6384",
        anio: "2025",
        caratula: "DELGADO C/ TRANSPORTES PATAGONIA S/ ACCIDENTE DE TRABAJO",
        idCiudad: 2,
      },
      {
        idOrganismo: 3,
        idTipoExpediente: 1,
        numero: "7192",
        anio: "2026",
        caratula: "SUÁREZ C/ MUNICIPALIDAD DE ZAPALA S/ RECLAMO SALARIAL",
        idCiudad: 2,
      },
      {
        idOrganismo: 3,
        idTipoExpediente: 1,
        numero: "8015",
        anio: "2024",
        caratula: "CAMPOS C/ FRIGORÍFICO ZAPALA S/ DESPIDO",
        idCiudad: 2,
      },
      {
        idOrganismo: 3,
        idTipoExpediente: 1,
        numero: "9026",
        anio: "2024",
        caratula: "RESTREPO C/ COOPERATIVA ZAPALA S/ SALARIOS",
        idCiudad: 2,
      },
      {
        idOrganismo: 3,
        idTipoExpediente: 1,
        numero: "1137",
        anio: "2025",
        caratula: "GUTIÉRREZ C/ EMPRESA LOGÍSTICA S/ ACCIDENTE",
        idCiudad: 2,
      },
      {
        idOrganismo: 3,
        idTipoExpediente: 1,
        numero: "2248",
        anio: "2025",
        caratula: "RÍOS C/ TRANSPORTES ZAPALA S/ DESPIDO",
        idCiudad: 2,
      },
      // San Martín de los Andes — Laboral (bajo)
      {
        idOrganismo: 4,
        idTipoExpediente: 1,
        numero: "1547",
        anio: "2026",
        caratula: "AGUILAR C/ HOTEL LANÍN S/ DESPIDO",
        idCiudad: 4,
      },
      {
        idOrganismo: 4,
        idTipoExpediente: 1,
        numero: "4813",
        anio: "2025",
        caratula: "GUTIÉRREZ C/ CONSTRUCTORA AUSTRAL S/ ENFERMEDAD INCULPABLE",
        idCiudad: 4,
      },
      {
        idOrganismo: 4,
        idTipoExpediente: 1,
        numero: "5520",
        anio: "2024",
        caratula: "MENDOZA C/ TURISMO LANÍN S/ DESPIDO",
        idCiudad: 4,
      },
      {
        idOrganismo: 4,
        idTipoExpediente: 1,
        numero: "6631",
        anio: "2025",
        caratula: "SUÁREZ C/ HOTELERA SM S/ ACCIDENTE",
        idCiudad: 4,
      },
      // Centenario — Familia (muy bajo)
      {
        idOrganismo: 5,
        idTipoExpediente: 2,
        numero: "7923",
        anio: "2024",
        caratula: "QUINTERO C/ NAVARRO S/ RÉGIMEN DE COMUNICACIÓN",
        idCiudad: 5,
      },
      {
        idOrganismo: 5,
        idTipoExpediente: 2,
        numero: "9401",
        anio: "2026",
        caratula: "LOMBARDI C/ LOMBARDI S/ DIVORCIO VINCULAR",
        idCiudad: 5,
      },
      // Junín de los Andes — Ejecutivo (mínimo)
      {
        idOrganismo: 6,
        idTipoExpediente: 1,
        numero: "2956",
        anio: "2025",
        caratula: "RESTREPO C/ BLANCO S/ COBRO DE PESOS",
        idCiudad: 3,
      },
    ]);

    await knexMev("tipos_vinculos").insert([
      { descripcion: "ACTOR" },
      { descripcion: "DEMANDADO" },
      { descripcion: "CONDENADO" },
      { descripcion: "VICTIMA" },
      { descripcion: "TESTIGO" },
      { descripcion: "TERCERO" },
    ]);

    await knexMev("personas_expedientes").insert([
      { idExpediente: 1, idPersona: 1, idTipoVinculo: 1 },
      { idExpediente: 1, idPersona: 2, idTipoVinculo: 2 },
      { idExpediente: 2, idPersona: 9, idTipoVinculo: 1 },
      { idExpediente: 2, idPersona: 11, idTipoVinculo: 6 },
      { idExpediente: 3, idPersona: 6, idTipoVinculo: 1 },
      { idExpediente: 3, idPersona: 3, idTipoVinculo: 2 },
      { idExpediente: 4, idPersona: 7, idTipoVinculo: 1 },
      { idExpediente: 4, idPersona: 10, idTipoVinculo: 2 },
      { idExpediente: 5, idPersona: 4, idTipoVinculo: 1 },
      { idExpediente: 5, idPersona: 5, idTipoVinculo: 2 },
      { idExpediente: 6, idPersona: 2, idTipoVinculo: 1 },
      { idExpediente: 6, idPersona: 8, idTipoVinculo: 2 },
      { idExpediente: 7, idPersona: 8, idTipoVinculo: 1 },
      { idExpediente: 7, idPersona: 9, idTipoVinculo: 2 },
      { idExpediente: 8, idPersona: 10, idTipoVinculo: 1 },
      { idExpediente: 8, idPersona: 4, idTipoVinculo: 2 },
      { idExpediente: 9, idPersona: 11, idTipoVinculo: 1 },
      { idExpediente: 9, idPersona: 12, idTipoVinculo: 2 },
      { idExpediente: 10, idPersona: 3, idTipoVinculo: 3 },
      { idExpediente: 10, idPersona: 4, idTipoVinculo: 4 },
      { idExpediente: 11, idPersona: 12, idTipoVinculo: 3 },
      { idExpediente: 11, idPersona: 1, idTipoVinculo: 4 },
      { idExpediente: 12, idPersona: 1, idTipoVinculo: 3 },
      { idExpediente: 12, idPersona: 5, idTipoVinculo: 4 },
      { idExpediente: 13, idPersona: 9, idTipoVinculo: 3 },
      { idExpediente: 13, idPersona: 6, idTipoVinculo: 4 },
      { idExpediente: 14, idPersona: 3, idTipoVinculo: 3 },
      { idExpediente: 14, idPersona: 7, idTipoVinculo: 4 },
      { idExpediente: 15, idPersona: 7, idTipoVinculo: 1 },
      { idExpediente: 15, idPersona: 11, idTipoVinculo: 2 },
      { idExpediente: 16, idPersona: 5, idTipoVinculo: 1 },
      { idExpediente: 16, idPersona: 2, idTipoVinculo: 2 },
      { idExpediente: 17, idPersona: 6, idTipoVinculo: 1 },
      { idExpediente: 17, idPersona: 8, idTipoVinculo: 2 },
      { idExpediente: 18, idPersona: 4, idTipoVinculo: 1 },
      { idExpediente: 18, idPersona: 10, idTipoVinculo: 2 },
      { idExpediente: 19, idPersona: 4, idTipoVinculo: 1 },
      { idExpediente: 19, idPersona: 8, idTipoVinculo: 2 },
      { idExpediente: 20, idPersona: 10, idTipoVinculo: 1 },
      { idExpediente: 20, idPersona: 3, idTipoVinculo: 2 },
      { idExpediente: 21, idPersona: 8, idTipoVinculo: 1 },
      { idExpediente: 21, idPersona: 1, idTipoVinculo: 2 },
      { idExpediente: 22, idPersona: 2, idTipoVinculo: 1 },
      { idExpediente: 22, idPersona: 6, idTipoVinculo: 2 },
      { idExpediente: 23, idPersona: 1, idTipoVinculo: 1 },
      { idExpediente: 23, idPersona: 5, idTipoVinculo: 2 },
      { idExpediente: 24, idPersona: 11, idTipoVinculo: 1 },
      { idExpediente: 24, idPersona: 7, idTipoVinculo: 2 },
      { idExpediente: 25, idPersona: 7, idTipoVinculo: 1 },
      { idExpediente: 25, idPersona: 9, idTipoVinculo: 5 },
      { idExpediente: 26, idPersona: 1, idTipoVinculo: 1 },
      { idExpediente: 26, idPersona: 6, idTipoVinculo: 2 },
      { idExpediente: 27, idPersona: 9, idTipoVinculo: 1 },
      { idExpediente: 27, idPersona: 4, idTipoVinculo: 2 },
      { idExpediente: 28, idPersona: 10, idTipoVinculo: 1 },
      { idExpediente: 28, idPersona: 3, idTipoVinculo: 2 },
      { idExpediente: 29, idPersona: 5, idTipoVinculo: 1 },
      { idExpediente: 29, idPersona: 6, idTipoVinculo: 2 },
      { idExpediente: 30, idPersona: 12, idTipoVinculo: 1 },
      { idExpediente: 30, idPersona: 12, idTipoVinculo: 2 },
      { idExpediente: 31, idPersona: 2, idTipoVinculo: 1 },
      { idExpediente: 31, idPersona: 3, idTipoVinculo: 2 },
    ]);
  } catch (error) {
    console.error("Error:", error);
  } finally {
    // Destroy the Knex connection pool when done
    //await knexMev.destroy();
    console.log("Knex connection finally.");
  }
}

export default setupAndUseDatabase;
