import { signal } from '@angular/core';
import { Store } from '@ngrx/store';
import { Curso } from '@shared/models/curso';
import { CURSOS_FALSOS } from '../../../testing/cursos-falsos';
import { carregarCursosSeVazio } from './carregar-cursos-se-vazio';
import { CursosActions } from './cursos.actions';

describe('carregarCursosSeVazio', () => {
  let despachar: jasmine.Spy;

  function storeFalsa(lista: Curso[]): Store {
    despachar = jasmine.createSpy('dispatch');
    return { selectSignal: () => signal(lista), dispatch: despachar } as unknown as Store;
  }

  it('pede os cursos quando a lista está vazia', () => {
    carregarCursosSeVazio(storeFalsa([]));

    expect(despachar).toHaveBeenCalledOnceWith(CursosActions.carregar());
  });

  it('não pede de novo quando já existem cursos', () => {
    carregarCursosSeVazio(storeFalsa(CURSOS_FALSOS));

    expect(despachar).not.toHaveBeenCalled();
  });
});
