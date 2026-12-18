// fontes-de-cursos.ts - a lista de fontes que formam o catálogo.
// PRINCÍPIO O (aberto/fechado): fonte nova = uma classe nova + uma linha aqui.
import { InjectionToken, inject } from '@angular/core';
import { FonteDeCursos } from './fonte-de-cursos';
import { FonteParceiro } from './fonte-parceiro';
import { FontePortal } from './fonte-portal';

export const FONTES_DE_CURSOS = new InjectionToken<FonteDeCursos[]>('FONTES_DE_CURSOS', {
  providedIn: 'root',
  factory: () => [inject(FontePortal), inject(FonteParceiro)],
});
