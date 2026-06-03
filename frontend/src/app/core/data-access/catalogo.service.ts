import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, of, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { CatalogoItem, CatalogoTipo } from '../models/catalogo.model';

@Injectable({ providedIn: 'root' })
export class CatalogoService {
  private readonly http = inject(HttpClient);
  private readonly cache = new Map<CatalogoTipo, CatalogoItem[]>();

  listar(tipo: CatalogoTipo): Observable<CatalogoItem[]> {
    const cached = this.cache.get(tipo);
    if (cached) return of(cached);
    return this.http
      .get<CatalogoItem[]>(`${environment.apiUrl}/catalogos/${tipo}`)
      .pipe(tap((items) => this.cache.set(tipo, items)));
  }
}
