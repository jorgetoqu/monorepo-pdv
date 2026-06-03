import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { Button } from 'primeng/button';
import { Dialog } from 'primeng/dialog';

@Component({
  selector: 'app-confirm-modal',
  standalone: true,
  imports: [Dialog, Button],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <p-dialog
      [header]="title()"
      [visible]="open()"
      [modal]="true"
      [closable]="true"
      [draggable]="false"
      [style]="{ width: '28rem', maxWidth: '95vw' }"
      (visibleChange)="onVisibleChange($event)"
    >
      <p class="confirm-modal__message">{{ message() }}</p>
      <ng-template #footer>
        <p-button label="Cancelar" severity="secondary" [text]="true" (onClick)="cancel.emit()" />
        <p-button [label]="confirmLabel()" severity="danger" (onClick)="confirm.emit()" />
      </ng-template>
    </p-dialog>
  `,
  styles: [
    `
      .confirm-modal__message {
        margin: 0;
        color: var(--color-text-secondary);
        line-height: 1.5;
      }
    `,
  ],
})
export class ConfirmModalComponent {
  readonly open = input(false);
  readonly title = input('Confirmar acción');
  readonly message = input('¿Está seguro de continuar?');
  readonly confirmLabel = input('Confirmar');
  readonly confirm = output<void>();
  readonly cancel = output<void>();

  onVisibleChange(visible: boolean): void {
    if (!visible) {
      this.cancel.emit();
    }
  }
}
