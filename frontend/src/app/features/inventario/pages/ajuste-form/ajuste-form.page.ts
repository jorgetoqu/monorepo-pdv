import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Opcion } from '../../../../core/models/catalogo.model';
import { EntitySelectComponent } from '../../../../shared/components/entity-select/entity-select.component';
import { FormFieldComponent } from '../../../../shared/components/form-field/form-field.component';
import { PageHeaderComponent } from '../../../../shared/components/page-header/page-header.component';
import { fieldClass } from '../../../../shared/utils/form.utils';
import { ProductoService } from '../../../productos/data-access/producto.service';
import { InventarioService } from '../../data-access/inventario.service';

@Component({
  selector: 'app-ajuste-form-page',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, PageHeaderComponent, FormFieldComponent, EntitySelectComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page-content">
    <app-page-header title="Ajuste de inventario" subtitle="Registra una entrada o salida manual de existencias." />
    @if (error()) {
      <div class="alert alert--error">{{ error() }}</div>
    }
    <form class="card form-card" [formGroup]="form" (ngSubmit)="save()">
      <div class="form-grid">
        <app-form-field label="Producto" [control]="form.controls.productoCodigo" [required]="true">
          <app-entity-select
            formControlName="productoCodigo"
            [options]="productos()"
            placeholder="Seleccionar producto…"
            [invalid]="form.controls.productoCodigo.invalid && form.controls.productoCodigo.touched"
          />
        </app-form-field>
        <app-form-field label="Tipo de ajuste" [control]="form.controls.tipo" [required]="true">
          <select class="field-input" [class]="fieldClass(form.controls.tipo)" formControlName="tipo">
            <option value="ENTRADA">Entrada</option>
            <option value="SALIDA">Salida</option>
          </select>
        </app-form-field>
        <app-form-field label="Cantidad" [control]="form.controls.cantidad" [required]="true">
          <input
            class="field-input"
            type="number"
            min="1"
            [class]="fieldClass(form.controls.cantidad)"
            formControlName="cantidad"
          />
        </app-form-field>
        <app-form-field label="Motivo" [control]="form.controls.motivo" [required]="true" class="full-width">
          <textarea
            class="field-input"
            rows="3"
            [class]="fieldClass(form.controls.motivo)"
            formControlName="motivo"
          ></textarea>
        </app-form-field>
      </div>
      <div class="form-actions">
        <a routerLink="/inventario/movimientos" class="btn btn--secondary">Cancelar</a>
        <button type="submit" class="btn btn--primary" [disabled]="form.invalid || saving()">Registrar ajuste</button>
      </div>
    </form>
    </div>
  `,
})
export class AjusteFormPage {
  private readonly fb = inject(FormBuilder);
  private readonly service = inject(InventarioService);
  private readonly productoService = inject(ProductoService);
  private readonly router = inject(Router);

  protected readonly fieldClass = fieldClass;
  protected readonly saving = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly productos = signal<Opcion[]>([]);

  readonly form = this.fb.nonNullable.group({
    productoCodigo: [null as string | null, Validators.required],
    tipo: ['ENTRADA' as 'ENTRADA' | 'SALIDA', Validators.required],
    cantidad: [1, [Validators.required, Validators.min(1)]],
    motivo: ['', [Validators.required, Validators.maxLength(500)]],
  });

  constructor() {
    this.productoService.opciones().subscribe((items) => this.productos.set(items));
  }

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.saving.set(true);
    this.error.set(null);
    const raw = this.form.getRawValue();
    this.service
      .ajustar({
        productoCodigo: raw.productoCodigo!,
        tipo: raw.tipo,
        cantidad: raw.cantidad,
        motivo: raw.motivo,
      })
      .subscribe({
        next: () => void this.router.navigate(['/inventario/movimientos']),
        error: (e) => {
          this.error.set(e.error?.message ?? 'Error al registrar el ajuste');
          this.saving.set(false);
        },
        complete: () => this.saving.set(false),
      });
  }
}
