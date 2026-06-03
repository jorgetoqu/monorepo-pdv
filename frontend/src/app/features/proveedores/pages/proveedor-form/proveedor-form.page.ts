import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CatalogoService } from '../../../../core/data-access/catalogo.service';
import { CatalogoItem } from '../../../../core/models/catalogo.model';
import { FormFieldComponent } from '../../../../shared/components/form-field/form-field.component';
import { PageHeaderComponent } from '../../../../shared/components/page-header/page-header.component';
import { fieldClass } from '../../../../shared/utils/form.utils';
import { ProveedorService } from '../../data-access/proveedor.service';

@Component({
  selector: 'app-proveedor-form-page',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, PageHeaderComponent, FormFieldComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page-content">
      <app-page-header
        [title]="isEdit() ? 'Editar proveedor' : 'Nuevo proveedor'"
        [subtitle]="isEdit() ? 'Modifica los datos del proveedor.' : 'Registra un nuevo proveedor para compras.'"
      />
      @if (error()) {
        <div class="alert alert--error">{{ error() }}</div>
      }
      <form class="card form-card" [formGroup]="form" (ngSubmit)="save()">
      <div class="form-grid">
        <app-form-field label="Nombre comercial" [control]="form.controls.nombreComercial" [required]="true">
          <input class="field-input" [class]="fieldClass(form.controls.nombreComercial)" formControlName="nombreComercial" />
        </app-form-field>
        <app-form-field label="Razón social" [control]="form.controls.razonSocial">
          <input class="field-input" formControlName="razonSocial" />
        </app-form-field>
        <app-form-field label="Teléfono" [control]="form.controls.telefono">
          <input class="field-input" formControlName="telefono" />
        </app-form-field>
        <app-form-field label="Correo electrónico" [control]="form.controls.email">
          <input class="field-input" type="email" formControlName="email" />
        </app-form-field>
        <app-form-field label="Contacto principal" [control]="form.controls.contactoPrincipal">
          <input class="field-input" formControlName="contactoPrincipal" />
        </app-form-field>
        <app-form-field label="Estatus" [control]="form.controls.estatusId" [required]="true">
          <select class="field-input" [class]="fieldClass(form.controls.estatusId)" formControlName="estatusId">
            @for (e of estatus(); track e.id) {
              <option [ngValue]="e.id">{{ e.valor }}</option>
            }
          </select>
        </app-form-field>
        <app-form-field label="Dirección" [control]="form.controls.direccion" class="full-width">
          <textarea class="field-input" rows="2" formControlName="direccion"></textarea>
        </app-form-field>
      </div>
      <div class="form-actions">
        <a routerLink="/proveedores" class="btn btn--secondary">Cancelar</a>
        <button type="submit" class="btn btn--primary" [disabled]="form.invalid || saving()">Guardar</button>
      </div>
      </form>
    </div>
  `,
})
export class ProveedorFormPage {
  private readonly fb = inject(FormBuilder);
  private readonly service = inject(ProveedorService);
  private readonly catalogo = inject(CatalogoService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  protected readonly fieldClass = fieldClass;
  protected readonly isEdit = signal(false);
  protected readonly saving = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly estatus = signal<CatalogoItem[]>([]);

  readonly form = this.fb.nonNullable.group({
    nombreComercial: ['', [Validators.required, Validators.maxLength(150)]],
    razonSocial: [''],
    telefono: [''],
    email: ['', Validators.email],
    contactoPrincipal: [''],
    direccion: [''],
    estatusId: [1 as number, Validators.required],
  });

  constructor() {
    this.catalogo.listar('estatus-general').subscribe((items) => this.estatus.set(items));
    const folio = this.route.snapshot.paramMap.get('folio');
    if (folio && folio !== 'nuevo') {
      this.isEdit.set(true);
      this.service.obtener(folio).subscribe((p) =>
        this.form.patchValue({
          nombreComercial: p.nombreComercial,
          razonSocial: p.razonSocial ?? '',
          telefono: p.telefono ?? '',
          email: p.email ?? '',
          contactoPrincipal: p.contactoPrincipal ?? '',
          direccion: p.direccion ?? '',
          estatusId: p.estatusId,
        }),
      );
    }
  }

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.saving.set(true);
    this.error.set(null);
    const body = this.form.getRawValue();
    const folio = this.route.snapshot.paramMap.get('folio');
    const req =
      this.isEdit() && folio ? this.service.actualizar(folio, body) : this.service.crear(body);
    req.subscribe({
      next: () => void this.router.navigate(['/proveedores']),
      error: (e) => {
        this.error.set(e.error?.message ?? 'Error al guardar el proveedor');
        this.saving.set(false);
      },
      complete: () => this.saving.set(false),
    });
  }
}
