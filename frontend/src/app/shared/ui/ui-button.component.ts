import { ChangeDetectionStrategy, Component, computed, inject, input, output } from '@angular/core';
import { Router } from '@angular/router';
import { Button } from 'primeng/button';
import { AppIconName, primeIconClass } from '../icons/app-icons';

export type UiButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost';
export type UiButtonSize = 'sm' | 'md';

@Component({
  selector: 'app-ui-button',
  standalone: true,
  imports: [Button],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <p-button
      [type]="type()"
      [label]="iconOnly() ? undefined : label()"
      [icon]="iconClass() || undefined"
      [severity]="severity()"
      [size]="pSize()"
      [disabled]="disabled()"
      [text]="variant() === 'ghost'"
      [outlined]="variant() === 'secondary'"
      [rounded]="iconOnly()"
      [attr.title]="title()"
      [attr.aria-label]="title() || label() || null"
      styleClass="ui-button"
      (onClick)="handleClick($event)"
    />
  `,
})
export class UiButtonComponent {
  private readonly router = inject(Router);

  readonly label = input('');
  readonly icon = input<AppIconName>();
  readonly variant = input<UiButtonVariant>('primary');
  readonly size = input<UiButtonSize>('md');
  readonly type = input<'button' | 'submit'>('button');
  readonly disabled = input(false);
  readonly routerLink = input<string | unknown[] | null>(null);
  readonly iconOnly = input(false);
  readonly title = input<string>();
  readonly clicked = output<MouseEvent>();

  protected readonly iconClass = computed(() => {
    const icon = this.icon();
    return icon ? primeIconClass(icon) : '';
  });

  protected readonly severity = computed(() => {
    switch (this.variant()) {
      case 'danger':
        return 'danger';
      case 'secondary':
        return 'secondary';
      case 'ghost':
        return 'secondary';
      default:
        return undefined;
    }
  });

  protected readonly pSize = computed(() => (this.size() === 'sm' ? 'small' : undefined));

  handleClick(event: MouseEvent): void {
    if (this.disabled()) {
      return;
    }
    const link = this.routerLink();
    if (link) {
      const commands = Array.isArray(link) ? link : [link];
      void this.router.navigate(commands);
    }
    this.clicked.emit(event);
  }
}
