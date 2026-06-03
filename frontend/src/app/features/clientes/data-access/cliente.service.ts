import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { Opcion } from '../../../core/models/catalogo.model';
import { PageResponse } from '../../../core/models/page.model';
import { Cliente, ClienteRequest } from '../models/cliente.model';

@Injectable({ providedIn: 'root' })
export class ClienteService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiUrl}/clientes`;

  listar(params: Record<string, string | number | undefined>): Observable<PageResponse<Cliente>> {
    return this.http.get<PageResponse<Cliente>>(this.base, { params: this.toParams(params) });
  }

  opciones(): Observable<Opcion[]> {
    return this.http.get<Opcion[]>(`${this.base}/opciones`);
  }

  obtener(id: number): Observable<Cliente> {
    return this.http.get<Cliente>(`${this.base}/${id}`);
  }

  crear(body: ClienteRequest): Observable<Cliente> {
    return this.http.post<Cliente>(this.base, body);
  }

  actualizar(id: number, body: ClienteRequest): Observable<Cliente> {
    return this.http.put<Cliente>(`${this.base}/${id}`, body);
  }

  cambiarEstatus(id: number, estatusId: number): Observable<Cliente> {
    return this.http.patch<Cliente>(`${this.base}/${id}/estatus`, { estatusId });
  }

  private toParams(obj: Record<string, string | number | undefined>): HttpParams {
    let p = new HttpParams();
    for (const [k, v] of Object.entries(obj)) {
      if (v !== undefined && v !== null && v !== '') p = p.set(k, String(v));
    }
    return p;
  }
}
