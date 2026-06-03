import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { PageResponse } from '../../../core/models/page.model';
import { AjusteInventarioRequest, Movimiento, ReporteBajoStock } from '../models/inventario.model';

@Injectable({ providedIn: 'root' })
export class InventarioService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiUrl}/inventario`;

  movimientos(params: Record<string, string | number | boolean | undefined>): Observable<PageResponse<Movimiento>> {
    return this.http.get<PageResponse<Movimiento>>(`${this.base}/movimientos`, { params: this.toParams(params) });
  }

  ajustar(body: AjusteInventarioRequest): Observable<Movimiento> {
    return this.http.post<Movimiento>(`${this.base}/ajustes`, body);
  }

  bajoStock(params: Record<string, string | number | undefined>): Observable<ReporteBajoStock> {
    return this.http.get<ReporteBajoStock>(`${environment.apiUrl}/reportes/bajo-stock`, {
      params: this.toParams(params),
    });
  }

  private toParams(obj: Record<string, string | number | boolean | undefined>): HttpParams {
    let p = new HttpParams();
    for (const [k, v] of Object.entries(obj)) {
      if (v !== undefined && v !== null && v !== '') p = p.set(k, String(v));
    }
    return p;
  }
}
