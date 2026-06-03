import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CatalogoService } from '../../../../core/data-access/catalogo.service';
import { CatalogoItem } from '../../../../core/models/catalogo.model';
import { FormFieldComponent } from '../../../../shared/components/form-field/form-field.component';
import { PageHeaderComponent } from '../../../../shared/components/page-header/page-header.component';
import { fieldClass } from '../../../../shared/utils/form.utils';
import { CuponService } from '../../data-access/cupon.service';
import { CuponTipo } from '../../models/cupon.model';

@Component({
  selector: 'app-cupon-form-page',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, PageHeaderComponent, FormFieldComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page-content">
      <app-page-header [title]="isEdit() ? 'Editar cupón' : 'Nuevo cupón'" subtitle="Configura descuentos POS." />
      @if (error()) {
        <div class="alert alert--error">{{ error() }}</div>
      }
      <form class="card form-card" [formGroup]="form" (ngSubmit)="save()">
        <div class="form-grid">
          <app-form-field label="Código" [control]="form.controls.codigo" [required]="true">
            <input class="field-input" [class]="fieldClass(form.controls.codigo)" formControlName="codigo" />
          </app-form-field>
          <app-form-field label="Tipo" [control]="form.controls.tipo" [required]="true">
            <select class="field-input" formControlName="tipo">
              <option value="PORCENTAJE">Porcentaje</option>
              <option value="FIJO">Monto fijo</option>
            </select>
          </app-form-field>
          <app-form-field label="Valor" [control]="form.controls.valor" [required]="true">
            <input class="field-input" type="number" step="0.01" min="0.01" formControlName="valor" />
          </app-form-field>
          <app-form-field label="Fecha inicio" [control]="form.controls.fechaInicio" [required]="true">
            <input class="field-input" type="date" formControlName="fechaInicio" />
          </app-form-field>
          <app-form-field label="Fecha fin" [control]="form.controls.fechaFin" [required]="true">
            <input class="field-input" type="date" formControlName="fechaFin" />
          </app-form-field>
          <app-form-field label="Usos máximos" [control]="form.controls.usosMaximos">
            <input class="field-input" type="number" min="1" formControlName="usosMaximos" placeholder="Ilimitado" />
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
          <a routerLink="/cupones" class="btn btn--secondary">Cancelar</a>
          <button type="submit" class="btn btn--primary" [disabled]="form.invalid || saving()">Guardar</button>
        </div>
      </form>
    </div>
  `,
})
export class CuponFormPage {
  private readonly fb = inject(FormBuilder);
  private readonly service = inject(CuponService);
  private readonly catalogo = inject(CatalogoService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  protected readonly fieldClass = fieldClass;
  protected readonly isEdit = signal(false);
  protected readonly saving = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly estatus = signal<CatalogoItem[]>([]);

  readonly form = this.fb.nonNullable.group({
    codigo: ['', [Validators.required, Validators.maxLength(30)]],
    tipo: ['PORCENTAJE' as CuponTipo, Validators.required],
    valor: [0, [Validators.required, Validators.min(0.01)]],
    fechaInicio: ['', Validators.required],
    fechaFin: ['', Validators.required],
    usosMaximos: [null as number | null],
    estatusId: [1, Validators.required],
  });

  constructor() {
    this.catalogo.listar('estatus-general').subscribe((items) => this.estatus.set(items));
    const id = this.route.snapshot.paramMap.get('id');
    if (id && id !== 'nuevo') {
      this.isEdit.set(true);
      this.service.obtener(+id).subscribe((c) =>
        this.form.patchValue({
          codigo: c.codigo,
          tipo: c.tipo,
          valor: c.valor,
          fechaInicio: c.fechaInicio,
          fechaFin: c.fechaFin,
          usosMaximos: c.usosMaximos,
          estatusId: c.estatusId,
        }),
      );
    }
  }

  save(): void {
    if (this.form.invalid) return;
    this.saving.set(true);
    const raw = this.form.getRawValue();
    const body = {
      ...raw,
      usosMaximos: raw.usosMaximos ?? undefined,
    };
    const id = this.route.snapshot.paramMap.get('id');
    const req = this.isEdit() && id ? this.service.actualizar(+id, body) : this.service.crear(body);
    req.subscribe({
      next: () => void this.router.navigate(['/cupones']),
      error: (e) => {
        this.error.set(e.error?.message ?? 'Error al guardar');
        this.saving.set(false);
      },
      complete: () => this.saving.set(false),
    });
  }
}
