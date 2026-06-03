import { Injectable, computed, signal } from '@angular/core';
import { Producto } from '../../productos/models/producto.model';

export interface CartLine {
  productoCodigo: string;
  nombre: string;
  urlImagen: string | null;
  precioUnitario: number;
  cantidad: number;
  stockActual: number;
}

@Injectable()
export class PosCartService {
  readonly lines = signal<CartLine[]>([]);
  readonly clienteId = signal<number | null>(null);
  readonly vendedorUsername = signal<string | null>(null);
  readonly metodoPagoId = signal<number>(1);
  readonly notas = signal('');
  readonly cuponCodigo = signal('');
  readonly descuento = signal(0);
  readonly aplicarIva = signal(true);
  readonly ventaSuspendidaId = signal<number | null>(null);

  readonly subtotal = computed(() =>
    this.lines().reduce((sum, l) => sum + l.precioUnitario * l.cantidad, 0),
  );

  readonly montoIva = computed(() => {
    if (!this.aplicarIva()) return 0;
    const base = this.subtotal() - this.descuento();
    return base > 0 ? Math.round(base * 0.16 * 100) / 100 : 0;
  });

  readonly total = computed(() =>
    Math.round((this.subtotal() - this.descuento() + this.montoIva()) * 100) / 100,
  );

  readonly isEmpty = computed(() => this.lines().length === 0);

  addProduct(producto: Producto, qty = 1): string | null {
    if (producto.stockActual <= 0) return 'Sin stock disponible';
    const existing = this.lines().find((l) => l.productoCodigo === producto.codigoInterno);
    const newQty = (existing?.cantidad ?? 0) + qty;
    if (newQty > producto.stockActual) return 'Stock insuficiente';
    if (existing) {
      this.lines.update((lines) =>
        lines.map((l) =>
          l.productoCodigo === producto.codigoInterno ? { ...l, cantidad: newQty } : l,
        ),
      );
    } else {
      this.lines.update((lines) => [
        ...lines,
        {
          productoCodigo: producto.codigoInterno,
          nombre: producto.nombre,
          urlImagen: producto.urlImagen ?? null,
          precioUnitario: producto.precioVenta,
          cantidad: qty,
          stockActual: producto.stockActual,
        },
      ]);
    }
    return null;
  }

  setQuantity(codigo: string, cantidad: number): string | null {
    const line = this.lines().find((l) => l.productoCodigo === codigo);
    if (!line) return null;
    if (cantidad <= 0) {
      this.removeLine(codigo);
      return null;
    }
    if (cantidad > line.stockActual) return 'Stock insuficiente';
    this.lines.update((lines) =>
      lines.map((l) => (l.productoCodigo === codigo ? { ...l, cantidad } : l)),
    );
    return null;
  }

  removeLine(codigo: string): void {
    this.lines.update((lines) => lines.filter((l) => l.productoCodigo !== codigo));
  }

  clear(): void {
    this.lines.set([]);
    this.notas.set('');
    this.cuponCodigo.set('');
    this.descuento.set(0);
    this.ventaSuspendidaId.set(null);
  }

  loadFromSuspendida(data: {
    id: number;
    clienteId: number | null;
    vendedorUsername: string | null;
    metodoPagoId: number | null;
    notas: string | null;
    cuponCodigo: string | null;
    descuento: number;
    aplicarIva: boolean;
    detalles: CartLine[];
  }): void {
    this.ventaSuspendidaId.set(data.id);
    this.clienteId.set(data.clienteId);
    this.vendedorUsername.set(data.vendedorUsername);
    if (data.metodoPagoId) this.metodoPagoId.set(data.metodoPagoId);
    this.notas.set(data.notas ?? '');
    this.cuponCodigo.set(data.cuponCodigo ?? '');
    this.descuento.set(data.descuento);
    this.aplicarIva.set(data.aplicarIva);
    this.lines.set(data.detalles);
  }

  toVentaRequest(): {
    metodoPagoId: number;
    detalles: { productoCodigo: string; cantidad: number; precioUnitario: number }[];
    clienteId?: number;
    vendedorUsername?: string;
    notas?: string;
    cuponCodigo?: string;
    aplicarIva: boolean;
    ventaSuspendidaId?: number;
  } {
    return {
      metodoPagoId: this.metodoPagoId(),
      detalles: this.lines().map((l) => ({
        productoCodigo: l.productoCodigo,
        cantidad: l.cantidad,
        precioUnitario: l.precioUnitario,
      })),
      clienteId: this.clienteId() ?? undefined,
      vendedorUsername: this.vendedorUsername() ?? undefined,
      notas: this.notas() || undefined,
      cuponCodigo: this.cuponCodigo() || undefined,
      aplicarIva: this.aplicarIva(),
      ventaSuspendidaId: this.ventaSuspendidaId() ?? undefined,
    };
  }
}
