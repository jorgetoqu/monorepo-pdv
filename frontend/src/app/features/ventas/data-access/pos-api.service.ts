import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { Opcion } from '../../../core/models/catalogo.model';
import { DetalleVentaRequest, VentaRequest } from '../models/venta.model';

export interface VentaSuspendida {
  id: number;
  cajeroUsername: string;
  clienteId: number | null;
  clienteNombre: string | null;
  vendedorUsername: string | null;
  metodoPagoId: number | null;
  notas: string | null;
  cuponCodigo: string | null;
  descuento: number;
  subtotal: number;
  montoIva: number;
  total: number;
  aplicarIva: boolean;
  fechaSuspendida: string;
  detalles: VentaSuspendidaDetalle[];
}

export interface VentaSuspendidaDetalle {
  productoCodigo: string;
  productoNombre: string;
  urlImagen: string | null;
  cantidad: number;
  precioUnitario: number;
  subtotal: number;
}

export interface VentaSuspendidaRequest {
  clienteId?: number;
  vendedorUsername?: string;
  metodoPagoId?: number;
  notas?: string;
  cuponCodigo?: string;
  aplicarIva: boolean;
  detalles: DetalleVentaRequest[];
}

@Injectable({ providedIn: 'root' })
export class VentaSuspendidaService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiUrl}/ventas/suspendidas`;

  listar(): Observable<VentaSuspendida[]> {
    return this.http.get<VentaSuspendida[]>(this.base);
  }

  obtener(id: number): Observable<VentaSuspendida> {
    return this.http.get<VentaSuspendida>(`${this.base}/${id}`);
  }

  guardar(body: VentaSuspendidaRequest): Observable<VentaSuspendida> {
    return this.http.post<VentaSuspendida>(this.base, body);
  }

  eliminar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/${id}`);
  }
}

@Injectable({ providedIn: 'root' })
export class PosApiService {
  private readonly http = inject(HttpClient);

  siguienteFolio(): Observable<{ folio: string }> {
    return this.http.get<{ folio: string }>(`${environment.apiUrl}/ventas/siguiente-folio`);
  }

  vendedores(): Observable<Opcion[]> {
    return this.http.get<Opcion[]>(`${environment.apiUrl}/pos/vendedores`);
  }
}
