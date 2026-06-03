import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Card } from 'primeng/card';
import { UiIconComponent } from '../../ui/ui-icon.component';
import { AppIconName } from '../../icons/app-icons';

export type StatCardVariant = 'primary' | 'success' | 'warning' | 'purple' | 'info';

@Component({
  selector: 'app-stat-card',
  standalone: true,
  imports: [Card, UiIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <p-card styleClass="stat-card stat-card--{{ variant() }}">
      <div class="stat-card__layout">
        <div class="stat-card__icon">
          @if (iconName()) {
            <app-ui-icon [name]="iconName()!" size="md" />
          }
        </div>
        <div class="stat-card__body">
          <p class="stat-card__value">{{ value() }}</p>
          <p class="stat-card__label">{{ label() }}</p>
          @if (hint()) {
            <p class="stat-card__hint">{{ hint() }}</p>
          }
        </div>
      </div>
    </p-card>
  `,
  styles: [
    `
      :host ::ng-deep .stat-card {
        border: 1px solid var(--color-border);
        box-shadow: var(--shadow-sm);
      }
      :host ::ng-deep .stat-card .p-card-body {
        padding: 1rem 1.125rem;
      }
      .stat-card__layout {
        display: flex;
        align-items: flex-start;
        gap: 0.875rem;
        min-width: 0;
      }
      .stat-card__icon {
        width: 2.5rem;
        height: 2.5rem;
        border-radius: var(--radius-md);
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }
      :host ::ng-deep .stat-card--primary .stat-card__icon {
        background: var(--color-primary-light);
        color: var(--color-primary);
      }
      :host ::ng-deep .stat-card--success .stat-card__icon {
        background: var(--color-success-light);
        color: var(--color-success);
      }
      :host ::ng-deep .stat-card--warning .stat-card__icon {
        background: var(--color-warning-light);
        color: var(--color-warning);
      }
      :host ::ng-deep .stat-card--purple .stat-card__icon {
        background: var(--color-purple-light);
        color: var(--color-purple);
      }
      :host ::ng-deep .stat-card--info .stat-card__icon {
        background: var(--color-info-light);
        color: var(--color-info);
      }
      .stat-card__value {
        margin: 0;
        font-size: 1.375rem;
        font-weight: 700;
        line-height: 1.2;
        color: var(--color-text-primary);
      }
      .stat-card__label {
        margin: 0.15rem 0 0;
        font-size: var(--font-size-body);
        font-weight: 600;
        color: var(--color-text-primary);
      }
      .stat-card__hint {
        margin: 0.2rem 0 0;
        font-size: var(--font-size-label);
        color: var(--color-text-secondary);
      }
    `,
  ],
})
export class StatCardComponent {
  readonly label = input.required<string>();
  readonly value = input.required<string | number>();
  readonly hint = input<string>();
  readonly variant = input<StatCardVariant>('primary');
  /** Icono PrimeIcons vía nombre semántico. */
  readonly iconName = input<AppIconName>();
  /** @deprecated Usar iconName. Se mantiene por compatibilidad temporal. */
  readonly icon = input<string>();
}
