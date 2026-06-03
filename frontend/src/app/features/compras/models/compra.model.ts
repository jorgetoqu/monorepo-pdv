export interface DetalleCompra {
  productoCodigo: string;
  productoNombre: string;
  cantidad: number;
  costoUnitario: number;
  subtotal: number;
}

export interface Compra {
  folio: string;
  proveedorFolio: string;
  proveedorNombre: string;
  fechaCompra: string;
  referencia: string | null;
  total: number;
  estatusId: number;
  estatusValor: string;
  fechaRegistro: string;
  registroPor: string;
  detalles: DetalleCompra[];
}

export interface DetalleCompraRequest {
  productoCodigo: string;
  cantidad: number;
  costoUnitario: number;
}

export interface CompraRequest {
  proveedorFolio: string;
  fechaCompra: string;
  referencia?: string;
  detalles: DetalleCompraRequest[];
}
