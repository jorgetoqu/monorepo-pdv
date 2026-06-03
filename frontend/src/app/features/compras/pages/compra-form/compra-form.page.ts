import { DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Opcion } from '../../../../core/models/catalogo.model';
import { EntitySelectComponent } from '../../../../shared/components/entity-select/entity-select.component';
import { FormFieldComponent } from '../../../../shared/components/form-field/form-field.component';
import { PageHeaderComponent } from '../../../../shared/components/page-header/page-header.component';
import { fieldClass } from '../../../../shared/utils/form.utils';
import { ProductoService } from '../../../productos/data-access/producto.service';
import { ProveedorService } from '../../../proveedores/data-access/proveedor.service';
import { CompraService } from '../../data-access/compra.service';

@Component({
  selector: 'app-compra-form-page',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    RouterLink,
    PageHeaderComponent,
    FormFieldComponent,
    EntitySelectComponent,
    DecimalPipe,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page-content">
    <app-page-header title="Nueva compra" subtitle="Registra una compra a proveedor con sus productos." />
    @if (error()) {
      <div class="alert alert--error">{{ error() }}</div>
    }
    <form class="card form-card" [formGroup]="form" (ngSubmit)="save()">
      <div class="form-grid">
        <app-form-field label="Proveedor" [control]="form.controls.proveedorFolio" [required]="true">
          <app-entity-select
            formControlName="proveedorFolio"
            [options]="proveedores()"
            placeholder="Seleccionar proveedor…"
            [invalid]="form.controls.proveedorFolio.invalid && form.controls.proveedorFolio.touched"
          />
        </app-form-field>
        <app-form-field label="Fecha compra" [control]="form.controls.fechaCompra" [required]="true">
          <input
            class="field-input"
            type="date"
            [class]="fieldClass(form.controls.fechaCompra)"
            formControlName="fechaCompra"
          />
        </app-form-field>
        <app-form-field label="Referencia" [control]="form.controls.referencia">
          <input class="field-input" formControlName="referencia" />
        </app-form-field>
      </div>

      <h3 class="section-title">Productos</h3>
      <div formArrayName="detalles">
        @for (line of lineGroups; track $index; let i = $index) {
          <div class="line-item" [formGroupName]="i">
            <app-form-field label="Producto" [control]="line.controls['productoCodigo']" [required]="true">
              <app-entity-select
                formControlName="productoCodigo"
                [options]="productos()"
                placeholder="Seleccionar producto…"
                [invalid]="line.controls['productoCodigo'].invalid && line.controls['productoCodigo'].touched"
              />
            </app-form-field>
            <app-form-field label="Cantidad" [control]="line.controls['cantidad']" [required]="true">
              <input
                class="field-input"
                type="number"
                min="1"
                [class]="fieldClass(line.controls['cantidad'])"
                formControlName="cantidad"
              />
            </app-form-field>
            <app-form-field label="Costo unitario" [control]="line.controls['costoUnitario']" [required]="true">
              <input
                class="field-input"
                type="number"
                step="0.01"
                min="0"
                [class]="fieldClass(line.controls['costoUnitario'])"
                formControlName="costoUnitario"
              />
            </app-form-field>
            @if (detalles.length > 1) {
              <button type="button" class="btn btn--danger btn--sm" (click)="removeLine(i)">Quitar</button>
            }
          </div>
        }
      </div>
      <button type="button" class="btn btn--secondary" (click)="addLine()">Agregar línea</button>

      <p class="total">Total estimado: {{ total() | number: '1.2-2' }}</p>

      <div class="form-actions">
        <a routerLink="/compras" class="btn btn--secondary">Cancelar</a>
        <button type="submit" class="btn btn--primary" [disabled]="form.invalid || saving()">Registrar compra</button>
      </div>
    </form>
    </div>
  `,
  styles: [
    `
      .section-title {
        margin: 1.5rem 0 0.75rem;
        font-size: 1rem;
      }
      .line-item {
        display: grid;
        grid-template-columns: 2fr 1fr 1fr auto;
        gap: 0.75rem;
        align-items: end;
        margin-bottom: 0.75rem;
      }
      .total {
        margin: 1rem 0;
        font-weight: 600;
        text-align: right;
      }
      @media (max-width: 768px) {
        .line-item {
          grid-template-columns: 1fr;
        }
      }
    `,
  ],
})
export class CompraFormPage {
  private readonly fb = inject(FormBuilder);
  private readonly service = inject(CompraService);
  private readonly proveedorService = inject(ProveedorService);
  private readonly productoService = inject(ProductoService);
  private readonly router = inject(Router);

  protected readonly fieldClass = fieldClass;
  protected readonly saving = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly proveedores = signal<Opcion[]>([]);
  protected readonly productos = signal<Opcion[]>([]);

  readonly form = this.fb.nonNullable.group({
    proveedorFolio: [null as string | null, Validators.required],
    fechaCompra: [new Date().toISOString().slice(0, 10), Validators.required],
    referencia: [''],
    detalles: this.fb.array([this.createLine()]),
  });

  protected readonly total = computed(() =>
    this.detalles.controls.reduce((sum, g) => {
      const c = g.getRawValue();
      return sum + c.cantidad * c.costoUnitario;
    }, 0),
  );

  get detalles(): FormArray {
    return this.form.controls.detalles;
  }

  get lineGroups(): FormGroup[] {
    return this.detalles.controls as FormGroup[];
  }

  constructor() {
    this.proveedorService.opciones().subscribe((items) => this.proveedores.set(items));
    this.productoService.opciones().subscribe((items) => this.productos.set(items));
  }

  createLine() {
    return this.fb.nonNullable.group({
      productoCodigo: [null as string | null, Validators.required],
      cantidad: [1, [Validators.required, Validators.min(1)]],
      costoUnitario: [0, [Validators.required, Validators.min(0)]],
    });
  }

  addLine(): void {
    this.detalles.push(this.createLine());
  }

  removeLine(index: number): void {
    this.detalles.removeAt(index);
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
      proveedorFolio: raw.proveedorFolio!,
      fechaCompra: raw.fechaCompra,
      referencia: raw.referencia || undefined,
      detalles: raw.detalles.map((d) => ({
        productoCodigo: d.productoCodigo!,
        cantidad: d.cantidad,
        costoUnitario: d.costoUnitario,
      })),
    };
    this.service.registrar(body).subscribe({
      next: (c) => void this.router.navigate(['/compras', c.folio]),
      error: (e) => {
        this.error.set(e.error?.message ?? 'Error al registrar la compra');
        this.saving.set(false);
      },
      complete: () => this.saving.set(false),
    });
  }
}
