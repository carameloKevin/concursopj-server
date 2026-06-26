interface ModuleConfig {
  active: boolean;
  path: string;
  route: string;
  middleware?: any[];
}

export const modules: { [key: string]: ModuleConfig } = {
  serv: {
    active: false,
    path: "./modules/ServerRoute",
    route: "/srv",
    //middleware:
  },
  personas: {
    active: true,
    path: "./modules/personas",
    route: "/personas",
    //middleware:
  },
  configuracion: {
    active: true,
    path: "./modules/configuracion",
    route: "/configuracion",
    middleware: [],
  },
  organismos: {
    active: true,
    path: "./modules/organismos",
    route: "/organismos",
    middleware: [],
  },
  expedientes: {
    active: true,
    path: "./modules/expedientes",
    route: "/expedientes",
    middleware: [],
  },
  personasExpedientes: {
    active: true,
    path: "./modules/personas-expedientes",
    route: "/personas-expedientes",
    middleware: [],
  },
};

export const defaultLimit = 50;
export const maxLimit = 1000;
