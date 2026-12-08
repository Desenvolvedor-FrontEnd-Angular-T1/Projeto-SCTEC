// cadastro-aluno.spec.ts - REDE DE SEGURANÇA da refatoração.
// Estes testes descrevem o que a busca de CEP JÁ faz hoje.
// Podemos mudar o código por dentro: se continuarem verdes, o comportamento não mudou.
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideNgxMask } from 'ngx-mask';
import { CadastroAluno } from './cadastro-aluno';

const URL_CEP = 'https://viacep.com.br/ws/88010000/json/';

describe('CadastroAluno · busca de CEP', () => {
  let pagina: CadastroAluno;
  let api: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CadastroAluno],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        provideNgxMask(),
      ],
    }).compileComponents();

    pagina = TestBed.createComponent(CadastroAluno).componentInstance;
    api = TestBed.inject(HttpTestingController);
  });

  afterEach(() => api.verify());

  function buscar(cep: string): void {
    pagina.form.controls.cep.setValue(cep);
    pagina.buscarCep();
  }

  it('CEP incompleto: avisa e não chama a API', () => {
    buscar('8801');

    expect(pagina.erroCep()).toBe('Digite um CEP com 8 números.');
  });

  it('CEP encontrado: guarda o endereço', () => {
    buscar('88010000');
    api.expectOne(URL_CEP).flush({ cep: '88010-000', localidade: 'Florianópolis', uf: 'SC' });

    expect(pagina.endereco()?.localidade).toBe('Florianópolis');
    expect(pagina.carregando()).toBeFalse();
  });

  it('CEP inexistente: informa que não foi encontrado', () => {
    buscar('88010000');
    api.expectOne(URL_CEP).flush({ erro: true });

    expect(pagina.erroCep()).toBe('CEP não encontrado.');
    expect(pagina.endereco()).toBeNull();
  });

  it('sem internet: mostra o erro e desliga o carregando', () => {
    buscar('88010000');
    api.expectOne(URL_CEP).error(new ProgressEvent('error'));

    expect(pagina.erroCep()).toContain('internet');
    expect(pagina.carregando()).toBeFalse();
  });
});
