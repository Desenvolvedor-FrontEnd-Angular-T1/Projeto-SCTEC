// cursos-facade.spec.ts - Facade + Store de verdade (sem internet: não há effects aqui).
import { TestBed } from '@angular/core/testing';
import { Store, provideState, provideStore } from '@ngrx/store';
import { CURSOS_FALSOS } from '../../../testing/cursos-falsos';
import { CursosActions } from './cursos.actions';
import { CursosFacade } from './cursos-facade';
import { cursosFeature } from './cursos.feature';

describe('CursosFacade', () => {
  let facade: CursosFacade;
  let store: Store;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideStore(), provideState(cursosFeature)],
    });
    facade = TestBed.inject(CursosFacade);
    store = TestBed.inject(Store);
    store.dispatch(CursosActions.carregarSucesso({ cursos: CURSOS_FALSOS }));
  });

  it('expõe o catálogo', () => {
    expect(facade.cursos()).toEqual(CURSOS_FALSOS);
  });

  it('inscrever atualiza o total e a carga horária', () => {
    facade.inscrever(1);

    expect(facade.totalInscritos()).toBe(1);
    expect(facade.cargaHorariaTotal()).toBe(120);
    expect(facade.estaInscrito(1)).toBeTrue();
  });

  it('cancelar desfaz a inscrição', () => {
    facade.inscrever(1);
    facade.cancelar(1);

    expect(facade.estaInscrito(1)).toBeFalse();
    expect(facade.cursosInscritos()).toEqual([]);
  });

  it('adicionar coloca o curso no catálogo', () => {
    facade.adicionar({ ...CURSOS_FALSOS[0], id: 99 });

    expect(facade.cursos().length).toBe(3);
  });

  it('recarregar avisa a Store que está carregando', () => {
    facade.recarregar();

    expect(facade.carregando()).toBeTrue();
  });
});
