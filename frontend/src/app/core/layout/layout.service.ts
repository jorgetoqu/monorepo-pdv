import { Injectable, signal } from '@angular/core';

const STORAGE_KEY = 'abarrotes.sidebarCollapsed';

@Injectable({ providedIn: 'root' })
export class LayoutService {
  readonly sidebarCollapsed = signal(this.readCollapsed());
  readonly mobileMenuOpen = signal(false);

  /** Grupos del menú expandidos (acordeón). */
  readonly expandedGroups = signal<Set<string>>(
    new Set(['Inventario', 'Compras', 'Ventas', 'Reportes', 'Seguridad']),
  );

  toggleSidebar(): void {
    this.sidebarCollapsed.update((v) => {
      const next = !v;
      localStorage.setItem(STORAGE_KEY, String(next));
      return next;
    });
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen.update((v) => !v);
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
  }

  toggleGroup(label: string): void {
    this.expandedGroups.update((set) => {
      const next = new Set(set);
      if (next.has(label)) {
        next.delete(label);
      } else {
        next.add(label);
      }
      return next;
    });
  }

  isGroupExpanded(label: string): boolean {
    return this.expandedGroups().has(label);
  }

  private readCollapsed(): boolean {
    return localStorage.getItem(STORAGE_KEY) === 'true';
  }
}
