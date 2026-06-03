import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { AppIconName, primeIconClass } from '../icons/app-icons';

export type UiIconSize = 'sm' | 'md' | 'lg';

@Component({
  selector: 'app-ui-icon',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<i [class]="classes()" [attr.aria-hidden]="decorative() ? 'true' : null"></i>`,
  styles: [
    `
      :host {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        line-height: 1;
      }
      .ui-icon--sm {
        font-size: 0.875rem;
      }
      .ui-icon--md {
        font-size: 1.125rem;
      }
      .ui-icon--lg {
        font-size: 1.375rem;
      }
    `,
  ],
})
export class UiIconComponent {
  readonly name = input.required<AppIconName>();
  readonly size = input<UiIconSize>('md');
  readonly decorative = input(true);

  protected readonly classes = computed(
    () => `${primeIconClass(this.name())} ui-icon ui-icon--${this.size()}`,
  );
}
