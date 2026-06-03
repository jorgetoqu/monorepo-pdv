import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/auth/auth.service';
import { FormFieldComponent } from '../../../shared/components/form-field/form-field.component';
import { fieldClass } from '../../../shared/utils/form.utils';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [ReactiveFormsModule, FormFieldComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="login">
      <div class="login__panel">
        <div class="login__brand">
          <span class="login__brand-icon">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2 9m12-9l2 9m-6-9v9"/>
            </svg>
          </span>
          <div>
            <h1 class="login__title">Abarrotes</h1>
            <p class="login__tagline">Sistema de inventario y ventas</p>
          </div>
        </div>
        <div class="login__card card">
          <h2 class="login__heading">Iniciar sesión</h2>
          <p class="login__subtitle">Ingrese sus credenciales para acceder al panel.</p>
          @if (error()) {
            <div class="alert alert--error">{{ error() }}</div>
          }
          <form [formGroup]="form" (ngSubmit)="submit()">
            <app-form-field label="Usuario" [control]="form.controls.username" [required]="true">
              <input class="field-input" formControlName="username" autocomplete="username" />
            </app-form-field>
            <app-form-field label="Contraseña" [control]="form.controls.password" [required]="true">
              <input
                class="field-input"
                type="password"
                formControlName="password"
                autocomplete="current-password"
              />
            </app-form-field>
            <button type="submit" class="btn btn--primary login__submit" [disabled]="form.invalid || loading()">
              Ingresar
            </button>
          </form>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .login {
        min-height: 100vh;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 1.5rem;
        background: linear-gradient(145deg, var(--color-primary-light) 0%, var(--color-background) 45%, #fff 100%);
      }
      .login__panel {
        width: 100%;
        max-width: 26rem;
      }
      .login__brand {
        display: flex;
        align-items: center;
        gap: 0.875rem;
        margin-bottom: 1.5rem;
        justify-content: center;
      }
      .login__brand-icon {
        width: 3rem;
        height: 3rem;
        border-radius: var(--radius-full);
        background: var(--color-primary);
        color: #fff;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: var(--shadow-md);
      }
      .login__brand-icon svg {
        width: 1.375rem;
        height: 1.375rem;
      }
      .login__title {
        margin: 0;
        font-size: 1.375rem;
        font-weight: 700;
      }
      .login__tagline {
        margin: 0.15rem 0 0;
        color: var(--color-text-secondary);
        font-size: var(--font-size-body);
      }
      .login__card {
        padding: 1.5rem;
      }
      .login__heading {
        margin: 0 0 0.25rem;
        font-size: 1.125rem;
        font-weight: 700;
      }
      .login__subtitle {
        margin: 0 0 1.25rem;
        color: var(--color-text-secondary);
        font-size: var(--font-size-body);
      }
      .login__submit {
        width: 100%;
        margin-top: 0.5rem;
        padding-top: 0.65rem;
        padding-bottom: 0.65rem;
      }
      form {
        display: flex;
        flex-direction: column;
        gap: 1rem;
      }
    `,
  ],
})
export class LoginPage {
  private readonly fb = inject(FormBuilder);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly fieldClass = fieldClass;
  protected readonly error = signal<string | null>(null);
  protected readonly loading = signal(false);

  readonly form = this.fb.nonNullable.group({
    username: ['', Validators.required],
    password: ['', Validators.required],
  });

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.loading.set(true);
    this.error.set(null);
    this.auth.login(this.form.getRawValue()).subscribe({
      next: () => void this.router.navigate(['/productos']),
      error: () => {
        this.error.set('Credenciales inválidas. Verifique usuario y contraseña.');
        this.loading.set(false);
      },
      complete: () => this.loading.set(false),
    });
  }
}
