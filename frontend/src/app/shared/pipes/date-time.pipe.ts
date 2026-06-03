import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'dateTimeMx', standalone: true })
export class DateTimeMxPipe implements PipeTransform {
  transform(value: string | null | undefined): string {
    if (!value) return '—';
    return new Date(value).toLocaleString('es-MX');
  }
}
