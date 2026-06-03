import { EnvironmentProviders } from '@angular/core';
import { providePrimeNG } from 'primeng/config';
import { AbarrotesPreset } from './abarrotes.preset';

export function provideAppPrimeNG(): EnvironmentProviders {
  return providePrimeNG({
    theme: {
      preset: AbarrotesPreset,
      options: {
        darkModeSelector: false,
      },
    },
    translation: {
      accept: 'Aceptar',
      reject: 'Cancelar',
      choose: 'Elegir',
      upload: 'Subir',
      cancel: 'Cancelar',
      emptyMessage: 'Sin resultados',
      emptyFilterMessage: 'Sin coincidencias',
    },
  });
}
