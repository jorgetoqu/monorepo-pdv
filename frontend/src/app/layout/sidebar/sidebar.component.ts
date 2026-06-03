import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../core/auth/auth.service';
import { LayoutService } from '../../core/layout/layout.service';
import { AppIconName } from '../../shared/icons/app-icons';
import { UiIconComponent } from '../../shared/ui/ui-icon.component';

interface MenuItem {
  label: string;
  route: string;
  icon: AppIconName;
  adminOnly?: boolean;
}

interface MenuGroup {
  label: string;
  icon: AppIconName;
  items: MenuItem[];
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, UiIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss',
})
export class SidebarComponent {
  protected readonly auth = inject(AuthService);
  protected readonly layout = inject(LayoutService);

  private readonly groups: MenuGroup[] = [
    {
      label: 'Inventario',
      icon: 'box',
      items: [
        { label: 'Productos', route: '/productos', icon: 'box' },
        { label: 'Categorías', route: '/categorias', icon: 'tag' },
        { label: 'Movimientos', route: '/inventario/movimientos', icon: 'arrows' },
        { label: 'Bajo Stock', route: '/inventario/bajo-stock', icon: 'alert' },
      ],
    },
    {
      label: 'Compras',
      icon: 'truck',
      items: [
        { label: 'Proveedores', route: '/proveedores', icon: 'truck' },
        { label: 'Compras', route: '/compras', icon: 'receipt' },
      ],
    },
    {
      label: 'Ventas',
      icon: 'cart',
      items: [
        { label: 'Punto de venta', route: '/ventas/pos', icon: 'cart' },
        { label: 'Nueva Venta', route: '/ventas/nueva', icon: 'cartPlus' },
        { label: 'Ventas', route: '/ventas', icon: 'list' },
        { label: 'Clientes', route: '/clientes', icon: 'users' },
        { label: 'Cupones', route: '/cupones', icon: 'tag', adminOnly: true },
      ],
    },
    {
      label: 'Reportes',
      icon: 'chart',
      items: [
        { label: 'Ventas del Día', route: '/reportes/ventas-dia', icon: 'chart' },
        { label: 'Productos Más Vendidos', route: '/reportes/productos-mas-vendidos', icon: 'chart' },
      ],
    },
    {
      label: 'Seguridad',
      icon: 'shield',
      items: [{ label: 'Usuarios', route: '/usuarios', icon: 'users', adminOnly: true }],
    },
  ];

  protected readonly visibleGroups = computed(() =>
    this.groups
      .map((g) => ({
        ...g,
        items: g.items.filter((i) => !i.adminOnly || this.auth.isAdmin()),
      }))
      .filter((g) => g.items.length > 0),
  );

  protected onToggleClick(): void {
    if (this.isMobileViewport()) {
      this.layout.toggleMobileMenu();
    } else {
      this.layout.toggleSidebar();
    }
  }

  protected closeMobile(): void {
    this.layout.closeMobileMenu();
  }

  protected userInitials(): string {
    const name = this.auth.currentUser()?.nombre ?? 'U';
    return name
      .split(' ')
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase() ?? '')
      .join('');
  }

  protected roleLabel(): string {
    return this.auth.isAdmin() ? 'Administrador' : 'Cajero';
  }

  private isMobileViewport(): boolean {
    return typeof window !== 'undefined' && window.matchMedia('(max-width: 768px)').matches;
  }
}
