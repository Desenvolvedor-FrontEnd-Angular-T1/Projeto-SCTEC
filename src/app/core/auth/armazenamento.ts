import { InjectionToken } from '@angular/core';
import { criarArmazenamento } from './criar-armazenamento';

export const ARMAZENAMENTO = new InjectionToken<Storage>('ARMAZENAMENTO', {
  providedIn: 'root',
  factory: () => criarArmazenamento(() => localStorage),
});
