export interface CatalogoItem {
  id: number;
  valor: string;
}

export interface Opcion {
  id: string;
  etiqueta: string;
}

export type CatalogoTipo =
  | 'estatus-general'
  | 'tipo-movimiento'
  | 'metodo-pago'
  | 'estatus-operacion';
