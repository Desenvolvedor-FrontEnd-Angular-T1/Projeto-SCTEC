// curso-service.spec.ts - INTEGRAÇÃO service + HttpClient.
// HttpTestingController = uma "API de mentira": captura o pedido e nós escolhemos a resposta.
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Curso } from '@shared/models/curso';
import { CURSOS_FALSOS } from '../../../testing/cursos-falsos';
import { CursoService } from './curso-service';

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

  it('faz um GET e devolve os cursos', () => {
    // TODO 1: use http.expectOne() e flush()
    // Código esperado (escreva você mesmo, sem copiar e colar):
    let recebidos: Curso[] = [];
    service.listar().subscribe((cursos) => (recebidos = cursos));
    const pedido = http.expectOne('api/cursos.json');
    expect(pedido.request.method).toBe('GET');
    pedido.flush(CURSOS_FALSOS); // a "API" responde
    expect(recebidos).toEqual(CURSOS_FALSOS);
    // fail('TODO 1: escreva este teste');
  });

  it('repassa o erro quando a API falha', () => {
    // TODO 1: use http.expectOne() e flush()
    // Código esperado (escreva você mesmo, sem copiar e colar):
    let status = 0;
    service.listar().subscribe({ error: (erro) => (status = erro.status) });
    http.expectOne('api/cursos.json').flush('erro', { status: 500, statusText: 'Server Error' });
    expect(status).toBe(500);
    // fail('TODO 1: escreva este teste');
  });
});
