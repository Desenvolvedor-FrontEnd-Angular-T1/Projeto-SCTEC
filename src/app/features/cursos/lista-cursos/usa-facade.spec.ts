// usa-facade.spec.ts - se a página só conhece a Facade, o teste só precisa falsificar a Facade.
import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { CursosFacade } from '@core/state/cursos-facade';
import { CURSOS_FALSOS } from '../../../../testing/cursos-falsos';
import { ListaCursos } from './lista-cursos';
import { MinhasInscricoes } from '../../inscricoes/minhas-inscricoes/minhas-inscricoes';

function criarFacadeFalsa() {
  return {
    cursos: signal(CURSOS_FALSOS),
    carregando: signal(false),
    erro: signal<string | null>(null),
    cursosInscritos: signal(CURSOS_FALSOS),
    totalInscritos: signal(2),
    cargaHorariaTotal: signal(200),
    carregarSeVazio: jasmine.createSpy('carregarSeVazio'),
    recarregar: jasmine.createSpy('recarregar'),
    inscrever: jasmine.createSpy('inscrever'),
    cancelar: jasmine.createSpy('cancelar'),
    estaInscrito: () => false,
  };
}

describe('Páginas usam a CursosFacade (sem Store no teste)', () => {
  let facade: ReturnType<typeof criarFacadeFalsa>;

  beforeEach(() => {
    facade = criarFacadeFalsa();
    TestBed.configureTestingModule({
      providers: [provideRouter([]), { provide: CursosFacade, useValue: facade }],
    });
  });

  it('Cursos: mostra o catálogo e pede o carregamento à Facade', async () => {
    const fixture = TestBed.createComponent(ListaCursos);
    await fixture.whenStable();

    expect((fixture.nativeElement as HTMLElement).querySelectorAll('mat-card').length).toBe(2);
    expect(facade.carregarSeVazio).toHaveBeenCalled();
  });

  it('Cursos: clicar em "Inscrever" chama a Facade', async () => {
    const fixture = TestBed.createComponent(ListaCursos);
    await fixture.whenStable();

    (fixture.nativeElement as HTMLElement)
      .querySelector<HTMLButtonElement>('mat-card button')!
      .click();

    expect(facade.inscrever).toHaveBeenCalledWith(1);
  });

  it('Inscrições: mostra o total que veio da Facade', async () => {
    const fixture = TestBed.createComponent(MinhasInscricoes);
    await fixture.whenStable();

    expect((fixture.nativeElement as HTMLElement).textContent).toContain('200 h');
  });
});
