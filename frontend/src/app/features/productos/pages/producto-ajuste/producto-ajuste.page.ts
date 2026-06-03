import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormFieldComponent } from '../../../../shared/components/form-field/form-field.component';
import { PageHeaderComponent } from '../../../../shared/components/page-header/page-header.component';
import { fieldClass } from '../../../../shared/utils/form.utils';
import { InventarioService } from '../../../inventario/data-access/inventario.service';
import { ProductoService } from '../../data-access/producto.service';
import { Producto } from '../../models/producto.model';

@Component({
  selector: 'app-producto-ajuste-page',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, PageHeaderComponent, FormFieldComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page-content">
      <app-page-header title="Ajustar inventario" subtitle="Registra una entrada o salida para el producto seleccionado." />
      @if (producto()) {
        <div class="detail-summary">
          <div class="detail-summary__item">
            <span class="detail-summary__label">Producto</span>
            <span class="detail-summary__value">{{ producto()!.nombre }}</span>
          </div>
          <div class="detail-summary__item">
            <span class="detail-summary__label">Código</span>
            <span class="detail-summary__value"><span class="code-pill">{{ producto()!.codigoInterno }}</span></span>
          </div>
          <div class="detail-summary__item">
            <span class="detail-summary__label">Stock actual</span>
            <span class="detail-summary__value">{{ producto()!.stockActual }}</span>
          </div>
        </div>
      }
      @if (error()) {
        <div class="alert alert--error">{{ error() }}</div>
      }
      @if (success()) {
        <div class="alert alert--success">Ajuste registrado correctamente.</div>
      }
      <form class="card form-card" [formGroup]="form" (ngSubmit)="save()">
        <div class="form-grid">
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
          <a [routerLink]="['/productos', codigo]" class="btn btn--secondary">Cancelar</a>
          <button type="submit" class="btn btn--primary" [disabled]="form.invalid || saving()">Registrar ajuste</button>
        </div>
      </form>
    </div>
  `,
})
export class ProductoAjustePage {
  private readonly fb = inject(FormBuilder);
  private readonly productoService = inject(ProductoService);
  private readonly inventarioService = inject(InventarioService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  protected readonly fieldClass = fieldClass;
  protected readonly codigo = this.route.snapshot.paramMap.get('codigo')!;
  protected readonly producto = signal<Producto | null>(null);
  protected readonly saving = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly success = signal(false);

  readonly form = this.fb.nonNullable.group({
    tipo: ['ENTRADA' as 'ENTRADA' | 'SALIDA', Validators.required],
    cantidad: [1, [Validators.required, Validators.min(1)]],
    motivo: ['', [Validators.required, Validators.maxLength(500)]],
  });

  constructor() {
    this.productoService.obtener(this.codigo).subscribe(({ producto }) => this.producto.set(producto));
  }

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.saving.set(true);
    this.error.set(null);
    this.success.set(false);
    const body = { productoCodigo: this.codigo, ...this.form.getRawValue() };
    this.inventarioService.ajustar(body).subscribe({
      next: () => {
        this.success.set(true);
        void this.router.navigate(['/productos', this.codigo]);
      },
      error: (e) => {
        this.error.set(e.error?.message ?? 'Error al registrar el ajuste');
        this.saving.set(false);
      },
      complete: () => this.saving.set(false),
    });
  }
}
