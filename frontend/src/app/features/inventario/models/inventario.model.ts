export interface Movimiento {
  folio: string;
  productoCodigo: string;
  productoNombre: string;
  tipoMovimientoId: number;
  tipoMovimientoValor: string;
  cantidad: number;
  existenciaAnterior: number;
  existenciaNueva: number;
  referencia: string | null;
  motivo: string | null;
  fechaRegistro: string;
  registroPor: string;
}

export interface AjusteInventarioRequest {
  productoCodigo: string;
  tipo: 'ENTRADA' | 'SALIDA';
  cantidad: number;
  motivo: string;
}

export interface ReporteBajoStock {
  productos: import('../../productos/models/producto.model').Producto[];
  total: number;
}
