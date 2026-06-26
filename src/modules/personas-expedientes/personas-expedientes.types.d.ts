declare type PersonaExpediente = {
  id?: number;
  idExpediente: number;
  idPersona?: number;
  idTipoVinculo?: number;
};

declare type FiltrosPersonaExpediente = PersonaExpediente;

declare type InputPersonaExpediente = PersonaExpediente & {
  crearExpediente?: boolean;
};
