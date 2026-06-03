import {
  ChangeDetectionStrategy,
  Component,
  forwardRef,
  input,
  signal,
} from '@angular/core';
import { ControlValueAccessor, FormsModule, NG_VALUE_ACCESSOR } from '@angular/forms';
import { Select } from 'primeng/select';
import { Opcion } from '../../../core/models/catalogo.model';

@Component({
  selector: 'app-entity-select',
  standalone: true,
  imports: [FormsModule, Select],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => EntitySelectComponent),
      multi: true,
    },
  ],
  template: `
    <p-select
      styleClass="w-full entity-select"
      [options]="options()"
      optionLabel="etiqueta"
      optionValue="id"
      [placeholder]="placeholder()"
      [disabled]="disabled()"
      [invalid]="invalid()"
      [filter]="filterable()"
      filterPlaceholder="Buscar…"
      [showClear]="clearable()"
      appendTo="body"
      [ngModel]="value()"
      (ngModelChange)="onModelChange($event)"
      (onBlur)="onTouched()"
    />
  `,
})
export class EntitySelectComponent implements ControlValueAccessor {
  readonly options = input<Opcion[]>([]);
  readonly placeholder = input('Seleccionar…');
  readonly invalid = input(false);
  readonly filterable = input(true);
  readonly clearable = input(true);

  protected readonly value = signal<string | number | null>(null);
  protected disabled = signal(false);

  private onChange: (v: string | number | null) => void = () => undefined;
  protected onTouched: () => void = () => undefined;

  writeValue(v: string | number | null): void {
    this.value.set(v);
  }

  registerOnChange(fn: (v: string | number | null) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled.set(isDisabled);
  }

  onModelChange(val: string | number | null): void {
    this.value.set(val);
    this.onChange(val);
  }
}
