import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { AbstractControl, ReactiveFormsModule } from '@angular/forms';
import { fieldClass, isInvalid } from '../../utils/form.utils';

@Component({
  selector: 'app-form-field',
  standalone: true,
  imports: [ReactiveFormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <label class="form-field">
      <span class="form-field__label">
        {{ label() }}
        @if (required()) {
          <span class="form-field__required">*</span>
        }
        @if (help()) {
          <span class="form-field__help">{{ help() }}</span>
        }
      </span>
      <ng-content />
      @if (isInvalid(control())) {
        <span class="form-field__error">{{ errorMessage() || 'Campo obligatorio' }}</span>
      }
    </label>
  `,
  styles: [
    `
      .form-field {
        display: flex;
        flex-direction: column;
        gap: 0.35rem;
      }
      .form-field__label {
        font-size: var(--font-size-label);
        font-weight: 600;
        color: var(--color-text-primary);
      }
      .form-field__required {
        color: var(--color-danger);
        margin-left: 0.15rem;
      }
      .form-field__help {
        display: block;
        font-weight: 400;
        color: var(--color-text-secondary);
        margin-top: 0.15rem;
      }
      .form-field__error {
        font-size: var(--font-size-label);
        color: var(--color-danger);
      }
    `,
  ],
})
export class FormFieldComponent {
  readonly label = input.required<string>();
  readonly control = input<AbstractControl | null>(null);
  readonly required = input(false);
  readonly help = input<string>();
  readonly errorMessage = input<string>();

  protected readonly isInvalid = isInvalid;
  protected readonly fieldClass = fieldClass;
}
