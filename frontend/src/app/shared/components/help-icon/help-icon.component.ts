import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Tooltip } from 'primeng/tooltip';
import { UiIconComponent } from '../../ui/ui-icon.component';

@Component({
  selector: 'app-help-icon',
  standalone: true,
  imports: [UiIconComponent, Tooltip],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span class="help-icon" [pTooltip]="text()" tooltipPosition="top">
      <app-ui-icon name="help" size="sm" />
    </span>
  `,
  styles: [
    `
      .help-icon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 1.25rem;
        height: 1.25rem;
        border-radius: var(--radius-full);
        background: var(--color-background);
        color: var(--color-text-secondary);
        cursor: help;
        margin-left: 0.25rem;
        vertical-align: middle;
      }
    `,
  ],
})
export class HelpIconComponent {
  readonly text = input.required<string>();
}
