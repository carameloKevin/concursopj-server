declare type Expediente = {
  id?: number;
  idOrganismo: number;
  idTipoExpediente?: number;
  numero?: string;
  anio?: string;
  caratula?: string;
  idCiudad?: number;
};

declare type FiltrosExpediente = Expediente & { idPersona?: number };

declare type InputExpediente = Expediente & { idPersona?: number };
