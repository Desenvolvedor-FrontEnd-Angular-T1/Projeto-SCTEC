// sessao-storage.spec.ts - guardar e ler a sessão, sem login e sem HTTP.
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Usuario } from '@shared/models/usuario';
import { criarArmazenamentoFalso } from '../../../testing/armazenamento-falso';
import { ARMAZENAMENTO } from './armazenamento';
import { AuthService } from './auth-service';
import { SessaoStorage } from './sessao-storage';

const ANA: Usuario = { id: 1, nome: 'Ana', email: 'ana@sctec.com', foto: '', perfil: 'aluno' };
const TOKEN = `x.${btoa(JSON.stringify({ exp: 4_000_000_000 }))}.y`;

describe('SessaoStorage', () => {
  let armazenamento: Storage;
  let sessao: SessaoStorage;

  beforeEach(() => {
    armazenamento = criarArmazenamentoFalso();
    TestBed.configureTestingModule({
      providers: [{ provide: ARMAZENAMENTO, useValue: armazenamento }],
    });
    sessao = TestBed.inject(SessaoStorage);
  });

  it('lê o que foi salvo', () => {
    sessao.salvar({ token: TOKEN, usuario: ANA });

    expect(sessao.ler()).toEqual({ token: TOKEN, usuario: ANA });
  });

  it('com texto quebrado, devolve null e limpa', () => {
    armazenamento.setItem('sctec.token', TOKEN);
    armazenamento.setItem('sctec.usuario', '{ quebrado');

    expect(sessao.ler()).toBeNull();
    expect(armazenamento.getItem('sctec.usuario')).toBeNull();
  });

  it('limpar apaga a sessão', () => {
    sessao.salvar({ token: TOKEN, usuario: ANA });
    sessao.limpar();

    expect(armazenamento.length).toBe(0);
  });
});

describe('AuthService usa a SessaoStorage', () => {
  it('restaura o usuário que a SessaoStorage entregar', () => {
    const falsa = jasmine.createSpyObj<SessaoStorage>('SessaoStorage', ['ler', 'salvar', 'limpar']);
    falsa.ler.and.returnValue({ token: TOKEN, usuario: ANA });
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: ARMAZENAMENTO, useValue: criarArmazenamentoFalso() },
        { provide: SessaoStorage, useValue: falsa },
      ],
    });

    expect(TestBed.inject(AuthService).usuario()?.nome).toBe('Ana');
  });
});
