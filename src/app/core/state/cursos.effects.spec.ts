// cursos.effects.spec.ts - INTEGRAÇÃO effect + service.
// O effect é "funcional": podemos chamá-lo passando um fluxo de actions e um service falso.
import { TestBed } from '@angular/core/testing';
import { Action } from '@ngrx/store';
import { Observable, firstValueFrom, of, throwError } from 'rxjs';
import { CursoService } from '@core/services/curso-service';
import { CURSOS_FALSOS } from '../../../testing/cursos-falsos';
import { CursosActions } from './cursos.actions';
import { carregarCursos } from './cursos.effects';

describe('effect carregarCursos', () => {
  let service: jasmine.SpyObj<CursoService>;

  beforeEach(() => {
    service = jasmine.createSpyObj<CursoService>('CursoService', ['listar']);
  });

  function executar(): Promise<Action> {
    const actions$ = of(CursosActions.carregar());
    const resultado$: Observable<Action> = TestBed.runInInjectionContext(() =>
      carregarCursos(actions$, service),
    );
    return firstValueFrom(resultado$);
  }

  it('responde com "carregarSucesso" quando a API funciona', async () => {
    // TODO 4: configure o spy e compare a action devolvida
    // Código esperado (escreva você mesmo, sem copiar e colar):
    //   service.listar.and.returnValue(of(CURSOS_FALSOS));
    //   const action = await executar();
    //   expect(action).toEqual(CursosActions.carregarSucesso({ cursos: CURSOS_FALSOS }));
    service.listar.and.returnValue(of(CURSOS_FALSOS));
    const action = await executar();
    expect(action).toEqual(CursosActions.carregarSucesso({ cursos: CURSOS_FALSOS }));
    // fail('TODO 4: escreva este teste');
  });

  it('responde com "carregarFalha" quando a API falha', async () => {
    // TODO 4: configure o spy e compare a action devolvida
    // Código esperado (escreva você mesmo, sem copiar e colar):
      service.listar.and.returnValue(throwError(() => new Error('sem rede')));
      const action = await executar();
      expect(action).toEqual(CursosActions.carregarFalha({ erro: 'Não foi possível carregar os cursos.' }));
    // fail('TODO 4: escreva este teste');
  });
});
