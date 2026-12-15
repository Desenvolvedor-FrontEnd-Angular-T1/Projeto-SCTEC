// lista-cursos.spec.ts - TESTE DE INTEGRAÇÃO da página Cursos.
// Peças DE VERDADE juntas: componente + template + Store + reducer + effect + service.
// Só a internet é falsa (HttpTestingController).
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideEffects } from '@ngrx/effects';
import { Store, provideState, provideStore } from '@ngrx/store';
import * as cursosEffects from '@core/state/cursos.effects';
import { cursosFeature } from '@core/state/cursos.feature';
import { CURSOS_FALSOS } from '../../../../testing/cursos-falsos';
import { responderCursos } from '../../../../testing/responder-cursos';
import { ListaCursos } from './lista-cursos';

describe('ListaCursos (integração)', () => {
  let fixture: ComponentFixture<ListaCursos>;
  let tela: HTMLElement;
  let api: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListaCursos],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        provideStore(),
        provideState(cursosFeature),
        provideEffects(cursosEffects),
      ],
    }).compileComponents();

    api = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(ListaCursos);
    tela = fixture.nativeElement as HTMLElement;
    await fixture.whenStable(); // ngOnInit despacha "carregar"
  });

  async function responderApi(): Promise<void> {
    responderCursos(api, CURSOS_FALSOS);
    await fixture.whenStable();
  }

  const cartoes = () => tela.querySelectorAll('mat-card');

  async function digitarNaBusca(texto: string): Promise<void> {
    const campo = tela.querySelector<HTMLInputElement>('input[type="search"]')!;
    campo.value = texto;
    campo.dispatchEvent(new Event('input'));
    await fixture.whenStable();
  }

  it('mostra "Carregando" enquanto a API não responde', () => {
    expect(tela.textContent).toContain('Carregando cursos...');
    api.expectOne('api/cursos.json');
  });

  it('mostra um cartão para cada curso', async () => {
    await responderApi();

    expect(cartoes().length).toBe(2);
    expect(tela.textContent).toContain('Desenvolvimento Front-End com Angular');
  });

  it('mostra a mensagem de erro quando a API falha', async () => {
    api.expectOne('api/cursos.json').flush('', { status: 500, statusText: 'Erro' });
    await fixture.whenStable();

    expect(tela.querySelector('[role="alert"]')?.textContent).toContain(
      'Não foi possível carregar',
    );
  });

  it('clicar em "Inscrever" muda o cartão e a Store', async () => {
    await responderApi();
    const botao = cartoes()[0].querySelector('button') as HTMLButtonElement;

    botao.click();
    await fixture.whenStable();

    const inscritos = TestBed.inject(Store).selectSignal(cursosFeature.selectInscritos);
    expect(inscritos()).toEqual([1]);
    expect(cartoes()[0].textContent).toContain('Inscrito');
  });

  it('estaInscrito() responde "sim" só para o curso inscrito', async () => {
    await responderApi();

    fixture.componentInstance.inscrever(1);

    expect(fixture.componentInstance.estaInscrito(1)).toBeTrue();
    expect(fixture.componentInstance.estaInscrito(2)).toBeFalse();
  });

  it('a busca filtra os cartões e informa a quantidade', async () => {
    await responderApi();

    await digitarNaBusca('python');

    expect(cartoes().length).toBe(1);
    expect(tela.querySelector('.resultado')?.textContent).toContain('1 de 2 cursos');
  });

  it('a busca sem resultado mostra um aviso', async () => {
    await responderApi();

    await digitarNaBusca('cobol');

    expect(cartoes().length).toBe(0);
    expect(tela.textContent).toContain('Nenhum curso para mostrar.');
  });
});
