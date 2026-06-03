import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'currencyMx', standalone: true })
export class CurrencyMxPipe implements PipeTransform {
  transform(value: number | string | null | undefined): string {
    const num = Number(value ?? 0);
    return new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' }).format(num);
  }
}
