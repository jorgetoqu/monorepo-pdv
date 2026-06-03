import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { PageResponse } from '../../../core/models/page.model';
import { Cupon, CuponRequest, CuponValidarResponse } from '../models/cupon.model';

@Injectable({ providedIn: 'root' })
export class CuponService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiUrl}/cupones`;

  listar(params: Record<string, string | number | undefined>): Observable<PageResponse<Cupon>> {
    return this.http.get<PageResponse<Cupon>>(this.base, { params: this.toParams(params) });
  }

  obtener(id: number): Observable<Cupon> {
    return this.http.get<Cupon>(`${this.base}/${id}`);
  }

  crear(body: CuponRequest): Observable<Cupon> {
    return this.http.post<Cupon>(this.base, body);
  }

  actualizar(id: number, body: CuponRequest): Observable<Cupon> {
    return this.http.put<Cupon>(`${this.base}/${id}`, body);
  }

  validar(codigo: string, subtotal: number): Observable<CuponValidarResponse> {
    return this.http.post<CuponValidarResponse>(`${this.base}/validar`, { codigo, subtotal });
  }

  private toParams(obj: Record<string, string | number | undefined>): HttpParams {
    let p = new HttpParams();
    for (const [k, v] of Object.entries(obj)) {
      if (v !== undefined && v !== null && v !== '') p = p.set(k, String(v));
    }
    return p;
  }
}
