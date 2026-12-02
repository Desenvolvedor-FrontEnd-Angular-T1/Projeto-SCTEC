// auth-interceptor.spec.ts - INTEGRAÇÃO HttpClient + interceptor + AuthService.
// Usamos um AuthService FALSO (spy): assim controlamos se existe token e vemos se o logout foi chamado.
import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { authInterceptor } from './auth-interceptor';
import { API_AUTH, AuthService } from './auth-service';

describe('authInterceptor', () => {
  let http: HttpClient;
  let api: HttpTestingController;
  let logout: jasmine.Spy;

  beforeEach(() => {
    logout = jasmine.createSpy('logout');

    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([authInterceptor])),
        provideHttpClientTesting(),
        { provide: AuthService, useValue: { token: signal('abc123'), logout } },
      ],
    });
    http = TestBed.inject(HttpClient);
    api = TestBed.inject(HttpTestingController);
  });

  afterEach(() => api.verify());

  it('coloca o token nos pedidos para a NOSSA API', () => {
    // TODO 2: verifique o cabeçalho Authorization e o logout
    // Código esperado (escreva você mesmo, sem copiar e colar):
      http.get(`${API_AUTH}/me`).subscribe();
      const pedido = api.expectOne(`${API_AUTH}/me`);
      expect(pedido.request.headers.get('Authorization')).toBe('Bearer abc123');
      pedido.flush({});
    // fail('TODO 2: escreva este teste');
  });

  it('NÃO envia o token para outros sites', () => {
    // TODO 2: verifique o cabeçalho Authorization e o logout
    // Código esperado (escreva você mesmo, sem copiar e colar):
      http.get('https://viacep.com.br/ws/88010000/json/').subscribe();
      const pedido = api.expectOne('https://viacep.com.br/ws/88010000/json/');
      expect(pedido.request.headers.has('Authorization')).toBeFalse();
      pedido.flush({});
    // fail('TODO 2: escreva este teste');
  });

  it('faz logout quando a API responde 401', () => {
    // TODO 2: verifique o cabeçalho Authorization e o logout
    // Código esperado (escreva você mesmo, sem copiar e colar):
      http.get(`${API_AUTH}/me`).subscribe({ error: () => undefined });
      api.expectOne(`${API_AUTH}/me`).flush('', { status: 401, statusText: 'Unauthorized' });
      expect(logout).toHaveBeenCalledTimes(1);
    // fail('TODO 2: escreva este teste');
  });
});
