import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CatalogoService } from '../../../../core/data-access/catalogo.service';
import { CatalogoItem } from '../../../../core/models/catalogo.model';
import { FormFieldComponent } from '../../../../shared/components/form-field/form-field.component';
import { PageHeaderComponent } from '../../../../shared/components/page-header/page-header.component';
import { fieldClass } from '../../../../shared/utils/form.utils';
import { UsuarioService } from '../../data-access/usuario.service';

const ROLES = ['ADMIN', 'CAJERO'] as const;

@Component({
  selector: 'app-usuario-form-page',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, PageHeaderComponent, FormFieldComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page-content">
      <app-page-header
        [title]="isEdit() ? 'Editar usuario' : 'Nuevo usuario'"
        [subtitle]="isEdit() ? 'Modifica la cuenta de acceso.' : 'Registra un nuevo usuario del sistema.'"
      />
      @if (error()) {
        <div class="alert alert--error">{{ error() }}</div>
      }
      <form class="card form-card" [formGroup]="form" (ngSubmit)="save()">
      <div class="form-grid">
        <app-form-field label="Usuario" [control]="form.controls.username" [required]="true">
          <input
            class="field-input"
            [class]="fieldClass(form.controls.username)"
            formControlName="username"
            [readonly]="isEdit()"
          />
        </app-form-field>
        <app-form-field
          [label]="isEdit() ? 'Contraseña (opcional)' : 'Contraseña'"
          [control]="form.controls.password"
          [required]="!isEdit()"
        >
          <input
            class="field-input"
            type="password"
            [class]="fieldClass(form.controls.password)"
            formControlName="password"
            autocomplete="new-password"
          />
        </app-form-field>
        <app-form-field label="Nombre" [control]="form.controls.nombre" [required]="true">
          <input class="field-input" [class]="fieldClass(form.controls.nombre)" formControlName="nombre" />
        </app-form-field>
        <app-form-field label="Estatus" [control]="form.controls.estatusId" [required]="true">
          <select class="field-input" [class]="fieldClass(form.controls.estatusId)" formControlName="estatusId">
            @for (e of estatus(); track e.id) {
              <option [ngValue]="e.id">{{ e.valor }}</option>
            }
          </select>
        </app-form-field>
        <div class="roles-field full-width">
          <span class="roles-field__label">Roles *</span>
          @for (role of roles; track role) {
            <label class="checkbox-label">
              <input type="checkbox" [checked]="hasRole(role)" (change)="toggleRole(role, $event)" />
              {{ role === 'ADMIN' ? 'Administrador' : 'Cajero' }}
            </label>
          }
          @if (form.controls.roles.invalid && form.controls.roles.touched) {
            <span class="field-error">Seleccione al menos un rol</span>
          }
        </div>
      </div>
      <div class="form-actions">
        <a routerLink="/usuarios" class="btn btn--secondary">Cancelar</a>
        <button type="submit" class="btn btn--primary" [disabled]="form.invalid || saving()">Guardar</button>
      </div>
      </form>
    </div>
  `,
  styles: [
    `
      .full-width {
        grid-column: 1 / -1;
      }
      .roles-field__label {
        display: block;
        font-weight: 600;
        margin-bottom: 0.5rem;
      }
      .checkbox-label {
        display: inline-flex;
        align-items: center;
        gap: 0.35rem;
        margin-right: 1rem;
      }
      .field-error {
        display: block;
        color: var(--color-danger);
        font-size: var(--font-size-label);
        margin-top: 0.35rem;
      }
    `,
  ],
})
export class UsuarioFormPage {
  private readonly fb = inject(FormBuilder);
  private readonly service = inject(UsuarioService);
  private readonly catalogo = inject(CatalogoService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  protected readonly fieldClass = fieldClass;
  protected readonly roles = ROLES;
  protected readonly isEdit = signal(false);
  protected readonly saving = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly estatus = signal<CatalogoItem[]>([]);

  readonly form = this.fb.nonNullable.group({
    username: ['', [Validators.required, Validators.maxLength(50)]],
    password: [''],
    nombre: ['', [Validators.required, Validators.maxLength(150)]],
    estatusId: [1 as number, Validators.required],
    roles: [[] as string[], [Validators.required, Validators.minLength(1)]],
  });

  constructor() {
    this.catalogo.listar('estatus-general').subscribe((items) => this.estatus.set(items));
    const id = this.route.snapshot.paramMap.get('id');
    if (id && id !== 'nuevo') {
      this.isEdit.set(true);
      this.service.obtener(Number(id)).subscribe((u) =>
        this.form.patchValue({
          username: u.username,
          nombre: u.nombre,
          estatusId: u.estatusId,
          roles: [...u.roles],
        }),
      );
    } else {
      this.form.controls.password.setValidators([Validators.required, Validators.minLength(6)]);
    }
  }

  hasRole(role: string): boolean {
    return this.form.controls.roles.value.includes(role);
  }

  toggleRole(role: string, event: Event): void {
    const checked = (event.target as HTMLInputElement).checked;
    const current = [...this.form.controls.roles.value];
    if (checked && !current.includes(role)) {
      current.push(role);
    } else if (!checked) {
      const idx = current.indexOf(role);
      if (idx >= 0) current.splice(idx, 1);
    }
    this.form.controls.roles.setValue(current);
    this.form.controls.roles.markAsTouched();
  }

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.saving.set(true);
    this.error.set(null);
    const raw = this.form.getRawValue();
    const body = {
      username: raw.username,
      nombre: raw.nombre,
      estatusId: raw.estatusId,
      roles: raw.roles,
      ...(raw.password ? { password: raw.password } : {}),
    };
    const id = this.route.snapshot.paramMap.get('id');
    const req =
      this.isEdit() && id ? this.service.actualizar(Number(id), body) : this.service.crear(body);
    req.subscribe({
      next: () => void this.router.navigate(['/usuarios']),
      error: (e) => {
        this.error.set(e.error?.message ?? 'Error al guardar el usuario');
        this.saving.set(false);
      },
      complete: () => this.saving.set(false),
    });
  }
}
