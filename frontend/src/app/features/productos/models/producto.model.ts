export interface Producto {
  codigoInterno: string;
  codigoBarras: string | null;
  nombre: string;
  descripcion: string | null;
  urlImagen: string | null;
  categoriaId: number;
  categoriaNombre: string;
  proveedorFolio: string | null;
  proveedorNombre: string | null;
  precioCompra: number;
  precioVenta: number;
  stockActual: number;
  stockMinimo: number;
  bajoStock: boolean;
  estatusId: number;
  estatusValor: string;
  fechaRegistro: string;
  registroPor: string;
  ultimaModificacion: string | null;
  modificadoPor: string | null;
}

export interface ProductoRequest {
  codigoInterno: string;
  codigoBarras?: string;
  nombre: string;
  descripcion?: string;
  urlImagen?: string;
  categoriaId: number;
  proveedorFolio?: string;
  precioCompra: number;
  precioVenta: number;
  stockActual: number;
  stockMinimo: number;
  estatusId: number;
}

export interface HistorialPrecio {
  id: number;
  precioCompraAnterior: number | null;
  precioCompraNuevo: number | null;
  precioVentaAnterior: number | null;
  precioVentaNuevo: number | null;
  fechaRegistro: string;
  registroPor: string;
}

export interface ProductoDetalle {
  producto: Producto;
  historialPrecios: HistorialPrecio[];
}
