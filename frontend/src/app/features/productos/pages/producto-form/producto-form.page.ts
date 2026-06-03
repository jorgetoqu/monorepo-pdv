import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CatalogoService } from '../../../../core/data-access/catalogo.service';
import { CatalogoItem, Opcion } from '../../../../core/models/catalogo.model';
import { CategoriaService } from '../../../categorias/data-access/categoria.service';
import { ProveedorService } from '../../../proveedores/data-access/proveedor.service';
import { EntitySelectComponent } from '../../../../shared/components/entity-select/entity-select.component';
import { FormFieldComponent } from '../../../../shared/components/form-field/form-field.component';
import { PageHeaderComponent } from '../../../../shared/components/page-header/page-header.component';
import { fieldClass } from '../../../../shared/utils/form.utils';
import { ProductoService } from '../../data-access/producto.service';

@Component({
  selector: 'app-producto-form-page',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    RouterLink,
    PageHeaderComponent,
    FormFieldComponent,
    EntitySelectComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page-content">
    <app-page-header
      [title]="isEdit() ? 'Editar producto' : 'Nuevo producto'"
      [subtitle]="isEdit() ? 'Modifica los datos del producto.' : 'Registra un nuevo producto en el catálogo.'"
    />
    @if (error()) {
      <div class="alert alert--error">{{ error() }}</div>
    }
    <form class="card form-card" [formGroup]="form" (ngSubmit)="save()">
      <div class="form-grid">
        <app-form-field label="Código interno" [control]="form.controls.codigoInterno" [required]="true">
          <input
            class="field-input"
            [class]="fieldClass(form.controls.codigoInterno)"
            formControlName="codigoInterno"
            [readonly]="isEdit()"
          />
        </app-form-field>
        <app-form-field label="Código de barras" [control]="form.controls.codigoBarras">
          <input class="field-input" formControlName="codigoBarras" />
        </app-form-field>
        <app-form-field label="Nombre" [control]="form.controls.nombre" [required]="true">
          <input class="field-input" [class]="fieldClass(form.controls.nombre)" formControlName="nombre" />
        </app-form-field>
        <app-form-field label="Categoría" [control]="form.controls.categoriaId" [required]="true">
          <select class="field-input" [class]="fieldClass(form.controls.categoriaId)" formControlName="categoriaId">
            <option [ngValue]="0" disabled>Seleccionar…</option>
            @for (c of categorias(); track c.id) {
              <option [ngValue]="+c.id">{{ c.etiqueta }}</option>
            }
          </select>
        </app-form-field>
        <app-form-field label="Proveedor sugerido" [control]="form.controls.proveedorFolio">
          <app-entity-select
            formControlName="proveedorFolio"
            [options]="proveedores()"
            placeholder="Opcional…"
            [invalid]="form.controls.proveedorFolio.invalid && form.controls.proveedorFolio.touched"
          />
        </app-form-field>
        <app-form-field label="Precio compra" [control]="form.controls.precioCompra" [required]="true">
          <input
            class="field-input"
            type="number"
            step="0.01"
            min="0"
            [class]="fieldClass(form.controls.precioCompra)"
            formControlName="precioCompra"
          />
        </app-form-field>
        <app-form-field label="Precio venta" [control]="form.controls.precioVenta" [required]="true">
          <input
            class="field-input"
            type="number"
            step="0.01"
            min="0.01"
            [class]="fieldClass(form.controls.precioVenta)"
            formControlName="precioVenta"
          />
        </app-form-field>
        <app-form-field label="Stock actual" [control]="form.controls.stockActual" [required]="true">
          <input
            class="field-input"
            type="number"
            min="0"
            [class]="fieldClass(form.controls.stockActual)"
            formControlName="stockActual"
          />
        </app-form-field>
        <app-form-field label="Stock mínimo" [control]="form.controls.stockMinimo" [required]="true">
          <input
            class="field-input"
            type="number"
            min="0"
            [class]="fieldClass(form.controls.stockMinimo)"
            formControlName="stockMinimo"
          />
        </app-form-field>
        <app-form-field label="Estatus" [control]="form.controls.estatusId" [required]="true">
          <select class="field-input" [class]="fieldClass(form.controls.estatusId)" formControlName="estatusId">
            @for (e of estatus(); track e.id) {
              <option [ngValue]="e.id">{{ e.valor }}</option>
            }
          </select>
        </app-form-field>
        <app-form-field label="Descripción" [control]="form.controls.descripcion" class="full-width">
          <textarea class="field-input" rows="3" formControlName="descripcion"></textarea>
        </app-form-field>
        <app-form-field label="URL imagen" [control]="form.controls.urlImagen" class="full-width">
          <input class="field-input" formControlName="urlImagen" placeholder="https://…" />
        </app-form-field>
      </div>
      <div class="form-actions">
        <a routerLink="/productos" class="btn btn--secondary">Cancelar</a>
        <button type="submit" class="btn btn--primary" [disabled]="form.invalid || saving()">Guardar</button>
      </div>
    </form>
    </div>
  `,
})
export class ProductoFormPage {
  private readonly fb = inject(FormBuilder);
  private readonly service = inject(ProductoService);
  private readonly catalogo = inject(CatalogoService);
  private readonly categoriaService = inject(CategoriaService);
  private readonly proveedorService = inject(ProveedorService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  protected readonly fieldClass = fieldClass;
  protected readonly isEdit = signal(false);
  protected readonly saving = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly estatus = signal<CatalogoItem[]>([]);
  protected readonly categorias = signal<Opcion[]>([]);
  protected readonly proveedores = signal<Opcion[]>([]);

  readonly form = this.fb.nonNullable.group({
    codigoInterno: ['', [Validators.required, Validators.maxLength(30)]],
    codigoBarras: [''],
    nombre: ['', [Validators.required, Validators.maxLength(150)]],
    descripcion: [''],
    urlImagen: [''],
    categoriaId: [0, [Validators.required, Validators.min(1)]],
    proveedorFolio: [null as string | null],
    precioCompra: [0, [Validators.required, Validators.min(0)]],
    precioVenta: [0, [Validators.required, Validators.min(0.01)]],
    stockActual: [0, [Validators.required, Validators.min(0)]],
    stockMinimo: [0, [Validators.required, Validators.min(0)]],
    estatusId: [1 as number, Validators.required],
  });

  constructor() {
    this.catalogo.listar('estatus-general').subscribe((items) => this.estatus.set(items));
    this.categoriaService.opciones().subscribe((items) => this.categorias.set(items));
    this.proveedorService.opciones().subscribe((items) => this.proveedores.set(items));
    const codigo = this.route.snapshot.paramMap.get('codigo');
    if (codigo && codigo !== 'nueva') {
      this.isEdit.set(true);
      this.service.obtener(codigo).subscribe(({ producto: p }) =>
        this.form.patchValue({
          codigoInterno: p.codigoInterno,
          codigoBarras: p.codigoBarras ?? '',
          nombre: p.nombre,
          descripcion: p.descripcion ?? '',
          urlImagen: p.urlImagen ?? '',
          categoriaId: p.categoriaId,
          proveedorFolio: p.proveedorFolio,
          precioCompra: p.precioCompra,
          precioVenta: p.precioVenta,
          stockActual: p.stockActual,
          stockMinimo: p.stockMinimo,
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
    const raw = this.form.getRawValue();
    const body = {
      ...raw,
      proveedorFolio: raw.proveedorFolio || undefined,
      codigoBarras: raw.codigoBarras || undefined,
      descripcion: raw.descripcion || undefined,
      urlImagen: raw.urlImagen || undefined,
    };
    const codigo = this.route.snapshot.paramMap.get('codigo');
    const req =
      this.isEdit() && codigo ? this.service.actualizar(codigo, body) : this.service.crear(body);
    req.subscribe({
      next: () => void this.router.navigate(['/productos']),
      error: (e) => {
        this.error.set(e.error?.message ?? 'Error al guardar el producto');
        this.saving.set(false);
      },
      complete: () => this.saving.set(false),
    });
  }
}
