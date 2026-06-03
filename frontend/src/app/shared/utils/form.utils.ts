import { AbstractControl } from '@angular/forms';

export function isInvalid(control: AbstractControl | null): boolean {
  return !!control && control.invalid && (control.dirty || control.touched);
}

export function fieldClass(control: AbstractControl | null): string {
  return isInvalid(control) ? 'field-input field-input--invalid' : 'field-input';
}
