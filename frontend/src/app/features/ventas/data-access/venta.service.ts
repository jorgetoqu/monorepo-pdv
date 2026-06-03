import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { PageResponse } from '../../../core/models/page.model';
import { Venta, VentaRequest } from '../models/venta.model';

@Injectable({ providedIn: 'root' })
export class VentaService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiUrl}/ventas`;

  listar(params: Record<string, string | number | boolean | undefined>): Observable<PageResponse<Venta>> {
    return this.http.get<PageResponse<Venta>>(this.base, { params: this.toParams(params) });
  }

  obtener(folio: string): Observable<Venta> {
    return this.http.get<Venta>(`${this.base}/${folio}`);
  }

  registrar(body: VentaRequest): Observable<Venta> {
    return this.http.post<Venta>(this.base, body);
  }

  siguienteFolio(): Observable<{ folio: string }> {
    return this.http.get<{ folio: string }>(`${this.base}/siguiente-folio`);
  }

  cancelar(folio: string): Observable<Venta> {
    return this.http.patch<Venta>(`${this.base}/${folio}/cancelar`, {});
  }

  private toParams(obj: Record<string, string | number | boolean | undefined>): HttpParams {
    let p = new HttpParams();
    for (const [k, v] of Object.entries(obj)) {
      if (v !== undefined && v !== null && v !== '') p = p.set(k, String(v));
    }
    return p;
  }
}
