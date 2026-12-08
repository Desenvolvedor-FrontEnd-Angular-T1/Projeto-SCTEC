// armazenamento.ts - onde a sessão é guardada.
// O AuthService pede "um armazenamento"; no app é o localStorage, no teste é um falso.
import { InjectionToken } from '@angular/core';

export const ARMAZENAMENTO = new InjectionToken<Storage>('ARMAZENAMENTO', {
  providedIn: 'root',
  factory: () => localStorage,
});
