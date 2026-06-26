declare type Organismo = {
  id?: number;
  codigo: string;
  nombre?: string;
  titulo?: string;
  idCiudad?: number;
  idFuero?: number;
};

declare type FiltrosOrganismo = Organismo;

declare type InputOrganismo = Organismo;
