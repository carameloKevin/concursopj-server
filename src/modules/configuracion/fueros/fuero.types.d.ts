declare type Fuero = {
  id?: number;
  nombre?: string;
  codigo?: string;
};

declare type InputFuero = Omit<Fuero, "id">;
