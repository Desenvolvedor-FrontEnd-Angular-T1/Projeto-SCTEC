// acessibilidade.spec.ts - TESTES DE ACESSIBILIDADE (Semana 8).
// 1) automático: axe-core (regras da WCAG)
// 2) específicos: o que o axe não sabe sobre o NOSSO projeto
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Type } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideEffects } from '@ngrx/effects';
import { provideState, provideStore } from '@ngrx/store';
import { provideNgxMask } from 'ngx-mask';
import * as cursosEffects from '@core/state/cursos.effects';
import { cursosFeature } from '@core/state/cursos.feature';
import { CadastroAluno } from '@features/alunos/cadastro-aluno/cadastro-aluno';
import { Login } from '@features/auth/login/login';
import { Contato } from '@features/contato/contato';
import { ListaCursos } from '@features/cursos/lista-cursos/lista-cursos';
import { verificarAcessibilidade } from '../testing/acessibilidade';
import { CURSOS_FALSOS } from '../testing/cursos-falsos';
import { responderCursos } from '../testing/responder-cursos';
import { App } from './app';

describe('Acessibilidade', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        provideStore(),
        provideState(cursosFeature),
        provideEffects(cursosEffects),
        provideNgxMask(),
      ],
    }).compileComponents();
  });

  async function abrir<T>(
    componente: Type<T>,
  ): Promise<{ fixture: ComponentFixture<T>; tela: HTMLElement }> {
    const fixture = TestBed.createComponent(componente);
    await fixture.whenStable();
    return { fixture, tela: fixture.nativeElement as HTMLElement };
  }

  async function abrirCursos(): Promise<HTMLElement> {
    const { fixture, tela } = await abrir(ListaCursos);
    responderCursos(TestBed.inject(HttpTestingController), CURSOS_FALSOS);
    await fixture.whenStable();
    return tela;
  }

  describe('regras automáticas (axe-core)', () => {
    it('estrutura geral: cabeçalho, conteúdo e rodapé', async () => {
      const { tela } = await abrir(App);
      await verificarAcessibilidade(tela);
    });

    it('página Cursos', async () => {
      await verificarAcessibilidade(await abrirCursos());
    });

    it('página Contato com erros visíveis', async () => {
      const { fixture, tela } = await abrir(Contato);
      tela.querySelector<HTMLButtonElement>('button[type="submit"]')!.click();
      await fixture.whenStable();
      await verificarAcessibilidade(tela);
    });

    it('página Login', async () => {
      const { tela } = await abrir(Login);
      await verificarAcessibilidade(tela);
    });

    it('página Cadastro de aluno', async () => {
      const { tela } = await abrir(CadastroAluno);
      await verificarAcessibilidade(tela);
    });
  });

  describe('regras do nosso projeto', () => {
    it('há um link "Pular para o conteúdo" que leva ao <main>', async () => {
      const { tela } = await abrir(App);

      const link = tela.querySelector<HTMLAnchorElement>('a.pular');
      const main = tela.querySelector<HTMLElement>('main#conteudo');

      expect(link?.textContent).toContain('Pular para o conteúdo');
      link?.click();
      expect(document.activeElement).toBe(main);
    });

    it('cada página tem um título principal <h1>', async () => {
      const { tela } = await abrir(Login);

      expect(tela.querySelectorAll('h1').length).toBe(1);
    });

    it('cada cartão de curso tem UMA imagem (o leitor não repete o texto)', async () => {
      const tela = await abrirCursos();

      tela.querySelectorAll('mat-card').forEach((cartao) => {
        expect(cartao.querySelectorAll('img').length).toBe(1);
      });
    });

    it('botões de inscrição dizem de qual curso são', async () => {
      const tela = await abrirCursos();

      const nome = tela.querySelector('mat-card button')?.getAttribute('aria-label');

      expect(nome).toBe('Inscrever em Desenvolvimento Front-End com Angular');
    });

    it('campo com erro fica marcado e ligado à mensagem', async () => {
      const { fixture, tela } = await abrir(Contato);

      tela.querySelector<HTMLButtonElement>('button[type="submit"]')!.click();
      await fixture.whenStable();

      const campo = tela.querySelector<HTMLInputElement>('#nome')!;
      expect(campo.getAttribute('aria-invalid')).toBe('true');
      expect(campo.getAttribute('aria-describedby')).toBe('nome-erro');
      expect(tela.querySelector('#nome-erro')?.textContent).toContain('Informe seu nome');
    });

    it('o contorno de foco tem pelo menos 3 : 1 sobre o fundo branco', () => {
      // amostra: pega a cor usada no contorno de foco do projeto
      const amostra = document.createElement('div');
      amostra.style.color = 'var(--foco, var(--laranja))';
      document.body.appendChild(amostra);

      const cor = getComputedStyle(amostra).color;
      amostra.remove();

      expect(contraste(cor, 'rgb(255, 255, 255)')).toBeGreaterThanOrEqual(3);
    });

    it('o link Inscrições informa o total em texto', async () => {
      const { tela } = await abrir(App);

      const link = tela.querySelector('a[href="/inscricoes"]');

      expect(link?.getAttribute('aria-label')).toBe('Inscrições: 0');
    });
  });
});

// Fórmula de contraste da WCAG. Recebe cores no formato "rgb(r, g, b)".
function contraste(frente: string, fundo: string): number {
  const luminancia = (cor: string): number => {
    const [r, g, b] = cor
      .match(/\d+/g)!
      .slice(0, 3)
      .map((valor) => {
        const canal = Number(valor) / 255;
        return canal <= 0.03928 ? canal / 12.92 : ((canal + 0.055) / 1.055) ** 2.4;
      });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const [claro, escuro] = [luminancia(frente), luminancia(fundo)].sort((a, b) => b - a);
  return (claro + 0.05) / (escuro + 0.05);
}
