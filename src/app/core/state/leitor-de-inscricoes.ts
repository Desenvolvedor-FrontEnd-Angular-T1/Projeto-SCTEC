import { InjectionToken, Signal, inject } from '@angular/core';
import { CursosFacade } from './cursos-facade';

export interface LeitorDeInscricoes {
  readonly totalInscritos: Signal<number>;
}

export const LEITOR_DE_INSCRICOES = new InjectionToken<LeitorDeInscricoes>('LEITOR_DE_INSCRICOES', {
  providedIn: 'root',
  factory: () => inject(CursosFacade),
});
