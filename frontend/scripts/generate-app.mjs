import { mkdirSync, writeFileSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'src');

function write(rel, content) {
  const full = join(root, rel);
  mkdirSync(dirname(full), { recursive: true });
  writeFileSync(full, content.replace(/^\n/, ''), 'utf8');
}

// --- Core models & services ---
write('environments/environment.ts', `
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080/api/v1',
};
`);

write('app/core/models/page.model.ts', `
export interface PageResponse<T> {
  content: T[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
}

export interface PageParams {
  page?: number;
  size?: number;
  sort?: string;
}
`);

write('app/core/models/catalogo.model.ts', `
export interface CatalogoItem {
  id: number;
  valor: string;
}

export interface Opcion {
  id: string;
  etiqueta: string;
}

export type CatalogoTipo = 'estatus-general' | 'tipo-movimiento' | 'metodo-pago' | 'estatus-operacion';
`);

write('app/core/auth/auth.models.ts', `
export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  username: string;
  nombre: string;
  roles: string[];
}

export interface AuthUser {
  username: string;
  nombre: string;
  roles: string[];
}
`);

write('app/core/auth/auth.service.ts', `
import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { AuthUser, LoginRequest, LoginResponse } from './auth.models';

const TOKEN_KEY = 'abarrotes_token';
const USER_KEY = 'abarrotes_user';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);

  private readonly userSignal = signal<AuthUser | null>(this.loadUser());

  readonly currentUser = this.userSignal.asReadonly();
  readonly isAuthenticated = computed(() => this.userSignal() !== null);
  readonly isAdmin = computed(() => this.userSignal()?.roles.includes('ADMIN') ?? false);

  login(request: LoginRequest) {
    return this.http.post<LoginResponse>(\`\${environment.apiUrl}/auth/login\`, request).pipe(
      tap((res) => {
        localStorage.setItem(TOKEN_KEY, res.token);
        const user: AuthUser = { username: res.username, nombre: res.nombre, roles: res.roles };
        localStorage.setItem(USER_KEY, JSON.stringify(user));
        this.userSignal.set(user);
      }),
    );
  }

  logout(): void {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    this.userSignal.set(null);
    void this.router.navigate(['/login']);
  }

  getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  private loadUser(): AuthUser | null {
    const raw = localStorage.getItem(USER_KEY);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as AuthUser;
    } catch {
      return null;
    }
  }
}
`);

write('app/core/guards/auth.guard.ts', `
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../auth/auth.service';

export const authGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  return auth.isAuthenticated() ? true : router.createUrlTree(['/login']);
};
`);

write('app/core/guards/role.guard.ts', `
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../auth/auth.service';

export const adminGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  return auth.isAdmin() ? true : router.createUrlTree(['/']);
};
`);

write('app/core/interceptors/jwt.interceptor.ts', `
import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../auth/auth.service';

export const jwtInterceptor: HttpInterceptorFn = (req, next) => {
  const token = inject(AuthService).getToken();
  if (token) {
    req = req.clone({ setHeaders: { Authorization: \`Bearer \${token}\` } });
  }
  return next(req);
};
`);

write('app/core/data-access/catalogo.service.ts', `
import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { environment } from '../../../environments/environment';
import { CatalogoItem, CatalogoTipo } from '../models/catalogo.model';

@Injectable({ providedIn: 'root' })
export class CatalogoService {
  private readonly http = inject(HttpClient);
  private readonly cache = new Map<CatalogoTipo, CatalogoItem[]>();

  listar(tipo: CatalogoTipo) {
    const cached = this.cache.get(tipo);
    if (cached) {
      return Promise.resolve(cached);
    }
    return this.http
      .get<CatalogoItem[]>(\`\${environment.apiUrl}/catalogos/\${tipo}\`)
      .toPromise()
      .then((items) => {
        this.cache.set(tipo, items ?? []);
        return items ?? [];
      });
  }
}
`);

write('app/shared/utils/form.utils.ts', `
import { AbstractControl } from '@angular/forms';

export function isInvalid(control: AbstractControl | null): boolean {
  return !!control && control.invalid && (control.dirty || control.touched);
}

export function fieldClass(control: AbstractControl | null): string {
  return isInvalid(control) ? 'field-input field-input--invalid' : 'field-input';
}
`);

write('app/shared/pipes/currency-mx.pipe.ts', `
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'currencyMx', standalone: true })
export class CurrencyMxPipe implements PipeTransform {
  transform(value: number | string | null | undefined): string {
    const num = Number(value ?? 0);
    return new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' }).format(num);
  }
}
`);

write('app/shared/pipes/date-time.pipe.ts', `
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'dateTimeMx', standalone: true })
export class DateTimeMxPipe implements PipeTransform {
  transform(value: string | null | undefined): string {
    if (!value) return '—';
    const d = new Date(value);
    return d.toLocaleString('es-MX');
  }
}
`);

console.log('Core files written');
