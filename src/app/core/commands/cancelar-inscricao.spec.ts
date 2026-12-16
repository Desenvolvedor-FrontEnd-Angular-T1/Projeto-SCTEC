// cancelar-inscricao.spec.ts - o comando e o botão "Desfazer" da página.
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideState, provideStore } from '@ngrx/store';
import { AvisoService } from '@core/services/aviso-service';
import { CursosActions } from '@core/state/cursos.actions';
import { CursosFacade } from '@core/state/cursos-facade';
import { cursosFeature } from '@core/state/cursos.feature';
import { MinhasInscricoes } from '@features/inscricoes/minhas-inscricoes/minhas-inscricoes';
import { Store } from '@ngrx/store';
import { CURSOS_FALSOS } from '../../../testing/cursos-falsos';
import { cancelarInscricao } from './cancelar-inscricao';

describe('comando cancelarInscricao', () => {
  const facade = jasmine.createSpyObj('facade', ['inscrever', 'cancelar']);

  it('executar cancela a inscrição', () => {
    cancelarInscricao(facade, 7).executar();

    expect(facade.cancelar).toHaveBeenCalledWith(7);
  });

  it('desfazer inscreve de novo', () => {
    cancelarInscricao(facade, 7).desfazer();

    expect(facade.inscrever).toHaveBeenCalledWith(7);
  });
});

describe('Minhas inscrições · desfazer', () => {
  it('oferece "Desfazer" e devolve a inscrição quando escolhido', async () => {
    const aviso = jasmine.createSpyObj<AvisoService>('AvisoService', ['oferecerDesfazer']);
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideStore(),
        provideState(cursosFeature),
        { provide: AvisoService, useValue: aviso },
      ],
    });
    const store = TestBed.inject(Store);
    store.dispatch(CursosActions.carregarSucesso({ cursos: CURSOS_FALSOS }));
    store.dispatch(CursosActions.inscrever({ cursoId: 1 }));
    const facade = TestBed.inject(CursosFacade);
    const fixture = TestBed.createComponent(MinhasInscricoes);
    await fixture.whenStable();

    fixture.componentInstance.cancelar(1);

    expect(facade.estaInscrito(1)).toBeFalse();
    expect(aviso.oferecerDesfazer).toHaveBeenCalled();
    aviso.oferecerDesfazer.calls.mostRecent().args[1](); // a pessoa clica em "Desfazer"
    expect(facade.estaInscrito(1)).toBeTrue();
  });
});
