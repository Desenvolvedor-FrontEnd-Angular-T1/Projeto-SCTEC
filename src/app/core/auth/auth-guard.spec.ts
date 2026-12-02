// auth-guard.spec.ts - INTEGRAÇÃO Router + guards.
// RouterTestingHarness navega de verdade (sem abrir o navegador na página).
import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { Usuario } from '@shared/models/usuario';
import { authGuard, perfilGuard } from './auth-guard';
import { AuthService } from './auth-service';

@Component({ template: 'página de teste' })
class PaginaFalsa {}

describe('guards de rota', () => {
  const usuario = signal<Usuario | null>(null);
  const ALUNO: Usuario = { id: 2, nome: 'Avery', email: 'a@a.com', foto: '', perfil: 'aluno' };

  beforeEach(() => {
    usuario.set(null);

    TestBed.configureTestingModule({
      providers: [
        provideRouter([
          { path: 'inscricoes', component: PaginaFalsa, canActivate: [authGuard] },
          { path: 'admin', component: PaginaFalsa, canMatch: [perfilGuard('admin')] },
          { path: 'login', component: PaginaFalsa },
          { path: 'acesso-negado', component: PaginaFalsa },
        ]),
        {
          provide: AuthService,
          useValue: { usuario, estaLogado: () => usuario() !== null },
        },
      ],
    });
  });

  it('visitante é enviado ao login, guardando o destino', async () => {
    // TODO 3: navegue com RouterTestingHarness e confira a URL
    // Código esperado (escreva você mesmo, sem copiar e colar):
      await RouterTestingHarness.create('/inscricoes');
      expect(TestBed.inject(Router).url).toBe('/login?returnUrl=%2Finscricoes');
    // fail('TODO 3: escreva este teste');
  });

  it('usuário logado entra em /inscricoes', async () => {
    // TODO 3: navegue com RouterTestingHarness e confira a URL
    // Código esperado (escreva você mesmo, sem copiar e colar):
      usuario.set(ALUNO);
      await RouterTestingHarness.create('/inscricoes');
      expect(TestBed.inject(Router).url).toBe('/inscricoes');
    // fail('TODO 3: escreva este teste');
  });

  it('aluno não entra na área admin', async () => {
    // TODO 3: navegue com RouterTestingHarness e confira a URL
    // Código esperado (escreva você mesmo, sem copiar e colar):
      usuario.set(ALUNO);
      await RouterTestingHarness.create('/admin');
      expect(TestBed.inject(Router).url).toBe('/acesso-negado');
    // fail('TODO 3: escreva este teste');
  });
});
