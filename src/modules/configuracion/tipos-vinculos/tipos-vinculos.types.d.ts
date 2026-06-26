declare type TipoVinculo = {
  id?: number;
  descripcion?: string;
};

declare type InputTipoVinculo = Omit<TipoVinculo, "id">;
