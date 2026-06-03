import { Producto } from '../../productos/models/producto.model';
import { Venta } from '../../ventas/models/venta.model';

export interface VentasDiaReporte {
  totalVentas: number;
  cantidadVentas: number;
  ventas: Venta[];
}

export interface ProductoMasVendido {
  productoCodigo: string;
  productoNombre: string;
  cantidadVendida: number;
  montoTotal: number;
}

export interface ReporteBajoStock {
  productos: Producto[];
  total: number;
}
