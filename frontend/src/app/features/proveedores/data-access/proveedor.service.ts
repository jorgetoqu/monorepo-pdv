import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { Opcion } from '../../../core/models/catalogo.model';
import { PageResponse } from '../../../core/models/page.model';
import { Proveedor, ProveedorRequest } from '../models/proveedor.model';

@Injectable({ providedIn: 'root' })
export class ProveedorService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiUrl}/proveedores`;

  listar(params: Record<string, string | number | boolean | undefined>): Observable<PageResponse<Proveedor>> {
    return this.http.get<PageResponse<Proveedor>>(this.base, { params: this.toParams(params) });
  }

  opciones(): Observable<Opcion[]> {
    return this.http.get<Opcion[]>(`${this.base}/opciones`);
  }

  obtener(folio: string): Observable<Proveedor> {
    return this.http.get<Proveedor>(`${this.base}/${folio}`);
  }

  crear(body: ProveedorRequest): Observable<Proveedor> {
    return this.http.post<Proveedor>(this.base, body);
  }

  actualizar(folio: string, body: ProveedorRequest): Observable<Proveedor> {
    return this.http.put<Proveedor>(`${this.base}/${folio}`, body);
  }

  cambiarEstatus(folio: string, estatusId: number): Observable<Proveedor> {
    return this.http.patch<Proveedor>(`${this.base}/${folio}/estatus`, { estatusId });
  }

  private toParams(obj: Record<string, string | number | boolean | undefined>): HttpParams {
    let p = new HttpParams();
    for (const [k, v] of Object.entries(obj)) {
      if (v !== undefined && v !== null && v !== '') p = p.set(k, String(v));
    }
    return p;
  }
}
