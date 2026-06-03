import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { Opcion } from '../../../core/models/catalogo.model';
import { PageResponse } from '../../../core/models/page.model';
import { Producto, ProductoDetalle, ProductoRequest } from '../models/producto.model';

@Injectable({ providedIn: 'root' })
export class ProductoService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiUrl}/productos`;

  listar(params: Record<string, string | number | boolean | undefined>): Observable<PageResponse<Producto>> {
    return this.http.get<PageResponse<Producto>>(this.base, { params: this.toParams(params) });
  }

  opciones(): Observable<Opcion[]> {
    return this.http.get<Opcion[]>(`${this.base}/opciones`);
  }

  obtener(codigo: string): Observable<ProductoDetalle> {
    return this.http.get<ProductoDetalle>(`${this.base}/${codigo}`);
  }

  crear(body: ProductoRequest): Observable<Producto> {
    return this.http.post<Producto>(this.base, body);
  }

  actualizar(codigo: string, body: ProductoRequest): Observable<Producto> {
    return this.http.put<Producto>(`${this.base}/${codigo}`, body);
  }

  cambiarEstatus(codigo: string, estatusId: number): Observable<Producto> {
    return this.http.patch<Producto>(`${this.base}/${codigo}/estatus`, { estatusId });
  }

  private toParams(obj: Record<string, string | number | boolean | undefined>): HttpParams {
    let p = new HttpParams();
    for (const [k, v] of Object.entries(obj)) {
      if (v !== undefined && v !== null && v !== '') p = p.set(k, String(v));
    }
    return p;
  }
}
