import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LayoutService } from '../../core/layout/layout.service';
import { UiIconComponent } from '../../shared/ui/ui-icon.component';
import { SidebarComponent } from '../sidebar/sidebar.component';

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [RouterOutlet, SidebarComponent, UiIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="shell" [class.shell--sidebar-collapsed]="layout.sidebarCollapsed()">
      <app-sidebar />
      <div class="shell__content">
        <header class="mobile-header">
          <button type="button" class="sidebar__toggle" (click)="layout.toggleMobileMenu()" aria-label="Abrir menú">
            <app-ui-icon name="menu" size="md" />
          </button>
          <span class="mobile-header__title">Abarrotes</span>
        </header>
        <main class="shell__main">
          <router-outlet />
        </main>
      </div>
    </div>
  `,
  styleUrl: './shell.component.scss',
})
export class ShellComponent {
  protected readonly layout = inject(LayoutService);
}
