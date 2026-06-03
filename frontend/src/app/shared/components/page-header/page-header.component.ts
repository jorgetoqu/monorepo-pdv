import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-page-header',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="page-header">
      <div class="page-header__text">
        @if (breadcrumb()) {
          <p class="page-header__breadcrumb">{{ breadcrumb() }}</p>
        }
        <h1 class="page-header__title">{{ title() }}</h1>
        @if (subtitle()) {
          <p class="page-header__subtitle">{{ subtitle() }}</p>
        }
      </div>
      <div class="page-header__actions">
        <ng-content />
      </div>
    </header>
  `,
  styles: [
    `
      .page-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        gap: 1rem;
        margin-bottom: 1.25rem;
        flex-wrap: wrap;
      }
      .page-header__breadcrumb {
        font-size: var(--font-size-label);
        color: var(--color-text-secondary);
        margin: 0 0 0.35rem;
        font-weight: 500;
      }
      .page-header__title {
        margin: 0;
        font-size: var(--font-size-title);
        font-weight: 700;
        color: var(--color-text-primary);
        letter-spacing: -0.02em;
        line-height: 1.2;
      }
      .page-header__subtitle {
        margin: 0.35rem 0 0;
        color: var(--color-text-secondary);
        font-size: var(--font-size-subtitle);
        max-width: 36rem;
        line-height: 1.45;
      }
      .page-header__actions {
        display: flex;
        gap: 0.5rem;
        align-items: center;
        flex-wrap: wrap;
        flex-shrink: 0;
      }
    `,
  ],
})
export class PageHeaderComponent {
  readonly title = input.required<string>();
  readonly subtitle = input<string>();
  readonly breadcrumb = input<string>();
}
