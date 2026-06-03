import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CatalogoService } from '../../../../core/data-access/catalogo.service';
import { CatalogoItem, Opcion } from '../../../../core/models/catalogo.model';
import { AuthService } from '../../../../core/auth/auth.service';
import { EntitySelectComponent } from '../../../../shared/components/entity-select/entity-select.component';
import { FormFieldComponent } from '../../../../shared/components/form-field/form-field.component';
import { PageHeaderComponent } from '../../../../shared/components/page-header/page-header.component';
import { CurrencyMxPipe } from '../../../../shared/pipes/currency-mx.pipe';
import { fieldClass } from '../../../../shared/utils/form.utils';
import { ProductoService } from '../../../productos/data-access/producto.service';
import { VentaService } from '../../data-access/venta.service';

@Component({
  selector: 'app-venta-nueva-page',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    RouterLink,
    PageHeaderComponent,
    FormFieldComponent,
    EntitySelectComponent,
    CurrencyMxPipe,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page-content">
    <app-page-header title="Nueva venta" subtitle="Registra una venta en el punto de venta." />
    @if (error()) {
      <div class="alert alert--error">{{ error() }}</div>
    }
    <form class="card form-card pos-form" [formGroup]="form" (ngSubmit)="save()">
      <div class="form-grid">
        <app-form-field label="Método de pago" [control]="form.controls.metodoPagoId" [required]="true">
          <select class="field-input" [class]="fieldClass(form.controls.metodoPagoId)" formControlName="metodoPagoId">
            @for (m of metodosPago(); track m.id) {
              <option [ngValue]="m.id">{{ m.valor }}</option>
            }
          </select>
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
                placeholder="Buscar producto…"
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
            <app-form-field label="Precio unitario" [control]="line.controls['precioUnitario']" [required]="true">
              <input
                class="field-input"
                type="number"
                step="0.01"
                min="0.01"
                [class]="fieldClass(line.controls['precioUnitario'])"
                formControlName="precioUnitario"
                [readonly]="!auth.isAdmin()"
              />
            </app-form-field>
            <span class="subtotal">{{ lineSubtotal(i) | currencyMx }}</span>
            @if (detalles.length > 1) {
              <button type="button" class="btn btn--danger btn--sm" (click)="removeLine(i)">Quitar</button>
            }
          </div>
        }
      </div>
      <button type="button" class="btn btn--secondary" (click)="addLine()">Agregar producto</button>

      <div class="total-bar">
        <span>Total:</span>
        <strong>{{ total() | currencyMx }}</strong>
      </div>

      <div class="form-actions">
        <a routerLink="/ventas" class="btn btn--secondary">Cancelar</a>
        <button type="submit" class="btn btn--primary" [disabled]="form.invalid || saving()">Cobrar</button>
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
        grid-template-columns: 2fr 1fr 1fr 6rem auto;
        gap: 0.75rem;
        align-items: end;
        margin-bottom: 0.75rem;
      }
      .subtotal {
        font-weight: 600;
        padding-bottom: 0.5rem;
      }
      .total-bar {
        display: flex;
        justify-content: flex-end;
        align-items: center;
        gap: 1rem;
        margin: 1.5rem 0 1rem;
        font-size: 1.25rem;
      }
      @media (max-width: 768px) {
        .line-item {
          grid-template-columns: 1fr;
        }
      }
    `,
  ],
})
export class VentaNuevaPage {
  private readonly fb = inject(FormBuilder);
  private readonly service = inject(VentaService);
  private readonly productoService = inject(ProductoService);
  private readonly catalogo = inject(CatalogoService);
  private readonly router = inject(Router);
  protected readonly auth = inject(AuthService);

  protected readonly fieldClass = fieldClass;
  protected readonly saving = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly productos = signal<Opcion[]>([]);
  protected readonly metodosPago = signal<CatalogoItem[]>([]);
  private readonly preciosCache = new Map<string, number>();

  readonly form = this.fb.nonNullable.group({
    metodoPagoId: [1 as number, Validators.required],
    detalles: this.fb.array([this.createLine()]),
  });

  protected readonly total = computed(() =>
    this.detalles.controls.reduce((sum, g) => {
      const c = g.getRawValue();
      return sum + c.cantidad * c.precioUnitario;
    }, 0),
  );

  get detalles(): FormArray {
    return this.form.controls.detalles;
  }

  get lineGroups(): FormGroup[] {
    return this.detalles.controls as FormGroup[];
  }

  constructor() {
    this.productoService.opciones().subscribe((items) => this.productos.set(items));
    this.catalogo.listar('metodo-pago').subscribe((items) => this.metodosPago.set(items));
    this.productoService.listar({ page: 0, size: 500, estatusId: 1 }).subscribe((res) => {
      for (const p of res.content) {
        this.preciosCache.set(p.codigoInterno, p.precioVenta);
      }
    });
  }

  createLine() {
    const group = this.fb.nonNullable.group({
      productoCodigo: [null as string | null, Validators.required],
      cantidad: [1, [Validators.required, Validators.min(1)]],
      precioUnitario: [0, [Validators.required, Validators.min(0.01)]],
    });
    group.controls.productoCodigo.valueChanges.subscribe((codigo) => {
      if (codigo && this.preciosCache.has(codigo)) {
        group.patchValue({ precioUnitario: this.preciosCache.get(codigo)! });
      }
    });
    return group;
  }

  addLine(): void {
    this.detalles.push(this.createLine());
  }

  removeLine(index: number): void {
    this.detalles.removeAt(index);
  }

  lineSubtotal(index: number): number {
    const c = this.detalles.at(index).getRawValue();
    return c.cantidad * c.precioUnitario;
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
      metodoPagoId: raw.metodoPagoId,
      detalles: raw.detalles.map((d) => ({
        productoCodigo: d.productoCodigo!,
        cantidad: d.cantidad,
        precioUnitario: d.precioUnitario,
      })),
    };
    this.service.registrar(body).subscribe({
      next: (v) => void this.router.navigate(['/ventas', v.folio]),
      error: (e) => {
        this.error.set(e.error?.message ?? 'Error al registrar la venta');
        this.saving.set(false);
      },
      complete: () => this.saving.set(false),
    });
  }
}
