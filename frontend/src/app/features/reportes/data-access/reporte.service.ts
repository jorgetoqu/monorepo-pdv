import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { ProductoMasVendido, VentasDiaReporte } from '../models/reporte.model';

@Injectable({ providedIn: 'root' })
export class ReporteService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiUrl}/reportes`;

  ventasDia(params: Record<string, string | number | undefined>): Observable<VentasDiaReporte> {
    return this.http.get<VentasDiaReporte>(`${this.base}/ventas-dia`, { params: this.toParams(params) });
  }

  productosMasVendidos(params: Record<string, string | number | undefined>): Observable<ProductoMasVendido[]> {
    return this.http.get<ProductoMasVendido[]>(`${this.base}/productos-mas-vendidos`, {
      params: this.toParams(params),
    });
  }

  private toParams(obj: Record<string, string | number | undefined>): HttpParams {
    let p = new HttpParams();
    for (const [k, v] of Object.entries(obj)) {
      if (v !== undefined && v !== null && v !== '') p = p.set(k, String(v));
    }
    return p;
  }
}
