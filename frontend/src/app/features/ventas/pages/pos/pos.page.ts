import { ChangeDetectionStrategy, Component, ElementRef, inject, signal, viewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../../core/auth/auth.service';
import { CatalogoService } from '../../../../core/data-access/catalogo.service';
import { CatalogoItem, Opcion } from '../../../../core/models/catalogo.model';
import { ConfirmModalComponent } from '../../../../shared/components/confirm-modal/confirm-modal.component';
import { CurrencyMxPipe } from '../../../../shared/pipes/currency-mx.pipe';
import { UiButtonComponent } from '../../../../shared/ui/ui-button.component';
import { UiIconComponent } from '../../../../shared/ui/ui-icon.component';
import { CategoriaService } from '../../../categorias/data-access/categoria.service';
import { ProductoService } from '../../../productos/data-access/producto.service';
import { Producto } from '../../../productos/models/producto.model';
import { ClienteService } from '../../../clientes/data-access/cliente.service';
import { CuponService } from '../../../cupones/data-access/cupon.service';
import { PosApiService, VentaSuspendidaService } from '../../data-access/pos-api.service';
import { PosCartService } from '../../data-access/pos-cart.service';
import { VentaService } from '../../data-access/venta.service';
import { VentaSuspendida } from '../../data-access/pos-api.service';

@Component({
  selector: 'app-pos-page',
  standalone: true,
  imports: [
    FormsModule,
    CurrencyMxPipe,
    UiButtonComponent,
    UiIconComponent,
    ConfirmModalComponent,
  ],
  providers: [PosCartService],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './pos.page.html',
  styleUrl: './pos.page.scss',
})
export class PosPage {
  protected readonly auth = inject(AuthService);
  protected readonly cart = inject(PosCartService);
  private readonly productoService = inject(ProductoService);
  private readonly categoriaService = inject(CategoriaService);
  private readonly clienteService = inject(ClienteService);
  private readonly cuponService = inject(CuponService);
  private readonly ventaService = inject(VentaService);
  private readonly posApi = inject(PosApiService);
  private readonly suspendidaService = inject(VentaSuspendidaService);
  private readonly catalogo = inject(CatalogoService);

  private readonly searchInput = viewChild<ElementRef<HTMLInputElement>>('searchInput');

  protected readonly productos = signal<Producto[]>([]);
  protected readonly categorias = signal<Opcion[]>([]);
  protected readonly clientes = signal<Opcion[]>([]);
  protected readonly vendedores = signal<Opcion[]>([]);
  protected readonly metodosPago = signal<CatalogoItem[]>([]);
  protected readonly suspendidas = signal<VentaSuspendida[]>([]);
  protected readonly folioPreview = signal('—');
  protected readonly busqueda = signal('');
  protected readonly categoriaId = signal<number | null>(null);
  protected readonly page = signal(0);
  protected readonly totalPages = signal(0);
  protected readonly loading = signal(false);
  protected readonly saving = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly success = signal<string | null>(null);
  protected readonly showSuspendConfirm = signal(false);
  protected readonly showSuspendList = signal(false);
  protected readonly cuponInput = signal('');

  constructor() {
    this.catalogo.listar('metodo-pago').subscribe((items) => {
      this.metodosPago.set(items);
      if (items.length) this.cart.metodoPagoId.set(items[0].id);
    });
    this.categoriaService.opciones().subscribe((items) => this.categorias.set(items));
    this.clienteService.opciones().subscribe((items) => {
      this.clientes.set(items);
      const mostrador = items.find((c) => c.etiqueta.toLowerCase().includes('mostrador'));
      if (mostrador) this.cart.clienteId.set(+mostrador.id);
    });
    if (this.auth.isAdmin()) {
      this.posApi.vendedores().subscribe((items) => this.vendedores.set(items));
    } else {
      const user = this.auth.currentUser();
      if (user) {
        this.cart.vendedorUsername.set(user.username);
        this.vendedores.set([{ id: user.username, etiqueta: user.nombre }]);
      }
    }
    this.refreshFolio();
    this.loadProductos();
    this.loadSuspendidas();
    setTimeout(() => this.searchInput()?.nativeElement.focus(), 100);
  }

  protected onSearchInput(value: string): void {
    this.busqueda.set(value);
    this.page.set(0);
    this.loadProductos();
  }

  protected onSearchKeydown(event: KeyboardEvent): void {
    if (event.key !== 'Enter') return;
    const term = this.busqueda().trim();
    if (!term) return;
    const match = this.productos().find(
      (p) =>
        p.codigoInterno.toLowerCase() === term.toLowerCase() ||
        (p.codigoBarras && p.codigoBarras.toLowerCase() === term.toLowerCase()),
    );
    if (match) {
      this.addProduct(match);
      this.busqueda.set('');
      this.onSearchInput('');
    }
  }

  protected filterCategoria(id: number | null): void {
    this.categoriaId.set(id);
    this.page.set(0);
    this.loadProductos();
  }

  protected addProduct(producto: Producto): void {
    const err = this.cart.addProduct(producto);
    if (err) this.error.set(err);
    else this.error.set(null);
  }

  protected changeQty(codigo: string, qty: number): void {
    const err = this.cart.setQuantity(codigo, qty);
    if (err) this.error.set(err);
  }

  protected applyCupon(): void {
    const codigo = this.cuponInput().trim();
    if (!codigo) {
      this.cart.cuponCodigo.set('');
      this.cart.descuento.set(0);
      return;
    }
    this.cuponService.validar(codigo, this.cart.subtotal()).subscribe({
      next: (res) => {
        this.cart.cuponCodigo.set(res.codigo);
        this.cart.descuento.set(res.descuento);
        this.error.set(null);
      },
      error: (e) => this.error.set(e.error?.message ?? 'Cupón no válido'),
    });
  }

  protected cobrar(): void {
    if (this.cart.isEmpty()) {
      this.error.set('Agrega al menos un producto');
      return;
    }
    this.saving.set(true);
    this.error.set(null);
    this.ventaService.registrar(this.cart.toVentaRequest()).subscribe({
      next: (v) => {
        this.success.set(`Venta ${v.folio} registrada`);
        this.cart.clear();
        this.cuponInput.set('');
        this.refreshFolio();
        this.loadProductos();
        this.loadSuspendidas();
        this.saving.set(false);
      },
      error: (e) => {
        this.error.set(e.error?.message ?? 'Error al cobrar');
        this.saving.set(false);
      },
    });
  }

  protected confirmSuspender(): void {
    if (this.cart.isEmpty()) {
      this.error.set('No hay productos para suspender');
      return;
    }
    this.showSuspendConfirm.set(true);
  }

  protected suspender(): void {
    this.showSuspendConfirm.set(false);
    this.suspendidaService
      .guardar({
        clienteId: this.cart.clienteId() ?? undefined,
        vendedorUsername: this.cart.vendedorUsername() ?? undefined,
        metodoPagoId: this.cart.metodoPagoId(),
        notas: this.cart.notas() || undefined,
        cuponCodigo: this.cart.cuponCodigo() || undefined,
        aplicarIva: this.cart.aplicarIva(),
        detalles: this.cart.lines().map((l) => ({
          productoCodigo: l.productoCodigo,
          cantidad: l.cantidad,
          precioUnitario: l.precioUnitario,
        })),
      })
      .subscribe({
        next: () => {
          this.cart.clear();
          this.cuponInput.set('');
          this.success.set('Venta suspendida correctamente');
          this.loadSuspendidas();
        },
        error: (e) => this.error.set(e.error?.message ?? 'Error al suspender'),
      });
  }

  protected retomar(s: VentaSuspendida): void {
    this.suspendidaService.obtener(s.id).subscribe({
      next: (det) => {
        this.cart.loadFromSuspendida({
          id: det.id,
          clienteId: det.clienteId,
          vendedorUsername: det.vendedorUsername,
          metodoPagoId: det.metodoPagoId,
          notas: det.notas,
          cuponCodigo: det.cuponCodigo,
          descuento: det.descuento,
          aplicarIva: det.aplicarIva,
          detalles: det.detalles.map((d) => ({
            productoCodigo: d.productoCodigo,
            nombre: d.productoNombre,
            urlImagen: d.urlImagen,
            precioUnitario: d.precioUnitario,
            cantidad: d.cantidad,
            stockActual: d.cantidad,
          })),
        });
        this.cuponInput.set(det.cuponCodigo ?? '');
        this.showSuspendList.set(false);
      },
    });
  }

  protected descartarSuspendida(id: number, event: Event): void {
    event.stopPropagation();
    this.suspendidaService.eliminar(id).subscribe(() => this.loadSuspendidas());
  }

  protected clearCart(): void {
    this.cart.clear();
    this.cuponInput.set('');
  }

  protected goPage(p: number): void {
    this.page.set(p);
    this.loadProductos();
  }

  private loadProductos(): void {
    this.loading.set(true);
    this.productoService
      .listar({
        page: this.page(),
        size: 12,
        busqueda: this.busqueda() || undefined,
        categoriaId: this.categoriaId() ?? undefined,
        soloActivosConStock: true,
      })
      .subscribe({
        next: (res) => {
          this.productos.set(res.content);
          this.totalPages.set(res.totalPages);
          this.loading.set(false);
        },
        error: () => this.loading.set(false),
      });
  }

  private loadSuspendidas(): void {
    this.suspendidaService.listar().subscribe((items) => this.suspendidas.set(items));
  }

  private refreshFolio(): void {
    this.posApi.siguienteFolio().subscribe((r) => this.folioPreview.set(r.folio));
  }
}
