import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CatalogoService } from '../../../../core/data-access/catalogo.service';
import { CatalogoItem } from '../../../../core/models/catalogo.model';
import { FormFieldComponent } from '../../../../shared/components/form-field/form-field.component';
import { PageHeaderComponent } from '../../../../shared/components/page-header/page-header.component';
import { fieldClass } from '../../../../shared/utils/form.utils';
import { ClienteService } from '../../data-access/cliente.service';

@Component({
  selector: 'app-cliente-form-page',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, PageHeaderComponent, FormFieldComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page-content">
      <app-page-header [title]="isEdit() ? 'Editar cliente' : 'Nuevo cliente'" subtitle="Datos del cliente." />
      @if (error()) {
        <div class="alert alert--error">{{ error() }}</div>
      }
      <form class="card form-card" [formGroup]="form" (ngSubmit)="save()">
        <div class="form-grid">
          <app-form-field label="Nombre" [control]="form.controls.nombre" [required]="true">
            <input class="field-input" [class]="fieldClass(form.controls.nombre)" formControlName="nombre" />
          </app-form-field>
          <app-form-field label="Teléfono" [control]="form.controls.telefono">
            <input class="field-input" formControlName="telefono" />
          </app-form-field>
          <app-form-field label="Estatus" [control]="form.controls.estatusId" [required]="true">
            <select class="field-input" formControlName="estatusId">
              @for (e of estatus(); track e.id) {
                <option [ngValue]="e.id">{{ e.valor }}</option>
              }
            </select>
          </app-form-field>
        </div>
        <div class="form-actions">
          <a routerLink="/clientes" class="btn btn--secondary">Cancelar</a>
          <button type="submit" class="btn btn--primary" [disabled]="form.invalid || saving()">Guardar</button>
        </div>
      </form>
    </div>
  `,
})
export class ClienteFormPage {
  private readonly fb = inject(FormBuilder);
  private readonly service = inject(ClienteService);
  private readonly catalogo = inject(CatalogoService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  protected readonly fieldClass = fieldClass;
  protected readonly isEdit = signal(false);
  protected readonly saving = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly estatus = signal<CatalogoItem[]>([]);

  readonly form = this.fb.nonNullable.group({
    nombre: ['', [Validators.required, Validators.maxLength(150)]],
    telefono: [''],
    estatusId: [1, Validators.required],
  });

  constructor() {
    this.catalogo.listar('estatus-general').subscribe((items) => this.estatus.set(items));
    const id = this.route.snapshot.paramMap.get('id');
    if (id && id !== 'nuevo') {
      this.isEdit.set(true);
      this.service.obtener(+id).subscribe((c) =>
        this.form.patchValue({ nombre: c.nombre, telefono: c.telefono ?? '', estatusId: c.estatusId }),
      );
    }
  }

  save(): void {
    if (this.form.invalid) return;
    this.saving.set(true);
    const body = {
      ...this.form.getRawValue(),
      telefono: this.form.value.telefono || undefined,
    };
    const id = this.route.snapshot.paramMap.get('id');
    const req = this.isEdit() && id ? this.service.actualizar(+id, body) : this.service.crear(body);
    req.subscribe({
      next: () => void this.router.navigate(['/clientes']),
      error: (e) => {
        this.error.set(e.error?.message ?? 'Error al guardar');
        this.saving.set(false);
      },
      complete: () => this.saving.set(false),
    });
  }
}
