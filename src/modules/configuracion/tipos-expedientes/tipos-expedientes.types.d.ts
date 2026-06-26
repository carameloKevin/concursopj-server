declare type TipoExpediente = {
  id?: number;
  nombre: string;
};

declare type InputTipoExpediente = Omit<TipoExpediente, "id">;
