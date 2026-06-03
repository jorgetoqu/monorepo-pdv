export interface DetalleVenta {
  productoCodigo: string;
  productoNombre: string;
  cantidad: number;
  precioUnitario: number;
  subtotal: number;
}

export interface Venta {
  folio: string;
  fechaVenta: string;
  metodoPagoId: number;
  metodoPagoValor: string;
  clienteId: number | null;
  clienteNombre: string | null;
  vendedorUsername: string | null;
  notas: string | null;
  subtotal: number;
  descuento: number;
  montoIva: number;
  cuponCodigo: string | null;
  total: number;
  estatusId: number;
  estatusValor: string;
  fechaRegistro: string;
  registroPor: string;
  detalles: DetalleVenta[];
}

export interface DetalleVentaRequest {
  productoCodigo: string;
  cantidad: number;
  precioUnitario: number;
}

export interface VentaRequest {
  metodoPagoId: number;
  detalles: DetalleVentaRequest[];
  clienteId?: number;
  vendedorUsername?: string;
  notas?: string;
  cuponCodigo?: string;
  aplicarIva?: boolean;
  ventaSuspendidaId?: number;
}
