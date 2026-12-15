// curso-service.spec.ts - INTEGRAÇÃO service + HttpClient + adapter.
// HttpTestingController = uma "API de mentira": captura o pedido e nós escolhemos a resposta.
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Curso } from '@shared/models/curso';
import { CURSOS_FALSOS } from '../../../testing/cursos-falsos';
import { responderCursos } from '../../../testing/responder-cursos';
import { CursoService } from './curso-service';

const DO_PARCEIRO = {
  code: 9,
  title: 'Curso do parceiro',
  track: 'Qualidade',
  difficulty: 'basic',
  workloadMinutes: 600,
  summary: 'Resumo.',
  coverUrl: 'https://picsum.photos/seed/p/800/450',
};

describe('CursoService + HttpClient', () => {
  let service: CursoService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(CursoService);
    http = TestBed.inject(HttpTestingController);
  });

  // garante que nenhum pedido ficou sem resposta (e que não houve pedido a mais)
  afterEach(() => http.verify());

  it('faz um GET e devolve os cursos do portal', () => {
    let recebidos: Curso[] = [];

    service.listar().subscribe((cursos) => (recebidos = cursos));
    responderCursos(http, CURSOS_FALSOS);

    expect(recebidos).toEqual(CURSOS_FALSOS);
  });

  it('repassa o erro quando a API do portal falha', () => {
    let status = 0;

    service.listar().subscribe({ error: (erro) => (status = erro.status) });
    http.expectOne('api/cursos.json').flush('erro', { status: 500, statusText: 'Server Error' });
    http.match('api/cursos-parceiro.json'); // pedido cancelado junto

    expect(status).toBe(500);
  });

  it('junta os cursos do portal com os do parceiro, já traduzidos', () => {
    let nomes: string[] = [];

    service.listar().subscribe((cursos) => (nomes = cursos.map((curso) => curso.nome)));
    http.expectOne('api/cursos.json').flush(CURSOS_FALSOS);
    http.expectOne('api/cursos-parceiro.json').flush([DO_PARCEIRO]);

    expect(nomes.length).toBe(3);
    expect(nomes).toContain('Curso do parceiro');
  });

  it('se o parceiro falhar, o catálogo do portal continua aparecendo', () => {
    let recebidos: Curso[] = [];

    service.listar().subscribe((cursos) => (recebidos = cursos));
    http.expectOne('api/cursos.json').flush(CURSOS_FALSOS);
    http
      .expectOne('api/cursos-parceiro.json')
      .flush('erro', { status: 500, statusText: 'Server Error' });

    expect(recebidos).toEqual(CURSOS_FALSOS);
  });
});
