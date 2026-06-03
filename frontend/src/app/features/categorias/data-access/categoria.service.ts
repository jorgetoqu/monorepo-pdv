import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { Opcion } from '../../../core/models/catalogo.model';
import { PageResponse } from '../../../core/models/page.model';
import { Categoria, CategoriaRequest } from '../models/categoria.model';

@Injectable({ providedIn: 'root' })
export class CategoriaService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiUrl}/categorias`;

  listar(params: Record<string, string | number | boolean | undefined>): Observable<PageResponse<Categoria>> {
    return this.http.get<PageResponse<Categoria>>(this.base, { params: this.toParams(params) });
  }

  opciones(): Observable<Opcion[]> {
    return this.http.get<Opcion[]>(`${this.base}/opciones`);
  }

  obtener(id: number): Observable<Categoria> {
    return this.http.get<Categoria>(`${this.base}/${id}`);
  }

  crear(body: CategoriaRequest): Observable<Categoria> {
    return this.http.post<Categoria>(this.base, body);
  }

  actualizar(id: number, body: CategoriaRequest): Observable<Categoria> {
    return this.http.put<Categoria>(`${this.base}/${id}`, body);
  }

  cambiarEstatus(id: number, estatusId: number): Observable<Categoria> {
    return this.http.patch<Categoria>(`${this.base}/${id}/estatus`, { estatusId });
  }

  private toParams(obj: Record<string, string | number | boolean | undefined>): HttpParams {
    let p = new HttpParams();
    for (const [k, v] of Object.entries(obj)) {
      if (v !== undefined && v !== null && v !== '') p = p.set(k, String(v));
    }
    return p;
  }
}
