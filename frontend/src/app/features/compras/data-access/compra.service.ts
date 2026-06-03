import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { PageResponse } from '../../../core/models/page.model';
import { Compra, CompraRequest } from '../models/compra.model';

@Injectable({ providedIn: 'root' })
export class CompraService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiUrl}/compras`;

  listar(params: Record<string, string | number | boolean | undefined>): Observable<PageResponse<Compra>> {
    return this.http.get<PageResponse<Compra>>(this.base, { params: this.toParams(params) });
  }

  obtener(folio: string): Observable<Compra> {
    return this.http.get<Compra>(`${this.base}/${folio}`);
  }

  registrar(body: CompraRequest): Observable<Compra> {
    return this.http.post<Compra>(this.base, body);
  }

  cancelar(folio: string): Observable<Compra> {
    return this.http.patch<Compra>(`${this.base}/${folio}/cancelar`, {});
  }

  private toParams(obj: Record<string, string | number | boolean | undefined>): HttpParams {
    let p = new HttpParams();
    for (const [k, v] of Object.entries(obj)) {
      if (v !== undefined && v !== null && v !== '') p = p.set(k, String(v));
    }
    return p;
  }
}
