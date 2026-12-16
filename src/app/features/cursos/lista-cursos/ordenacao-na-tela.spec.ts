// ordenacao-na-tela.spec.ts - a página usa a estratégia escolhida.
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideEffects } from '@ngrx/effects';
import { provideState, provideStore } from '@ngrx/store';
import * as cursosEffects from '@core/state/cursos.effects';
import { cursosFeature } from '@core/state/cursos.feature';
import { CURSOS_FALSOS } from '../../../../testing/cursos-falsos';
import { responderCursos } from '../../../../testing/responder-cursos';
import { ListaCursos } from './lista-cursos';

describe('ListaCursos · ordenação', () => {
  let fixture: ComponentFixture<ListaCursos>;
  let tela: HTMLElement;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        provideStore(),
        provideState(cursosFeature),
        provideEffects(cursosEffects),
      ],
    });
    fixture = TestBed.createComponent(ListaCursos);
    tela = fixture.nativeElement as HTMLElement;
    await fixture.whenStable();
    responderCursos(TestBed.inject(HttpTestingController), CURSOS_FALSOS);
    await fixture.whenStable();
  });

  it('tem o campo "Ordenar por"', () => {
    expect(tela.querySelector('mat-select')).not.toBeNull();
    expect(tela.textContent).toContain('Ordenar por');
  });

  it('ao ordenar por menor carga, o curso mais curto vem primeiro', async () => {
    fixture.componentInstance.ordenarPor('menor-carga');
    await fixture.whenStable();

    expect(tela.querySelector('mat-card-title')?.textContent).toContain('Python');
  });
});
