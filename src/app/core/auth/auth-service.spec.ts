// auth-service.spec.ts - só é possível porque o armazenamento pode ser trocado.
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { criarArmazenamentoFalso } from '../../../testing/armazenamento-falso';
import { ARMAZENAMENTO } from './armazenamento';
import { AuthService } from './auth-service';

const TOKEN_VALIDO = `x.${btoa(JSON.stringify({ exp: 4_000_000_000 }))}.y`;
const ANA = { id: 1, nome: 'Ana', email: 'ana@sctec.com', foto: '', perfil: 'aluno' };

function criarService(armazenamento: Storage): AuthService {
  TestBed.configureTestingModule({
    providers: [
      provideRouter([]),
      provideHttpClient(),
      provideHttpClientTesting(),
      { provide: ARMAZENAMENTO, useValue: armazenamento },
    ],
  });
  return TestBed.inject(AuthService);
}

describe('AuthService · sessão salva', () => {
  it('restaura o usuário quando o token ainda vale', () => {
    const armazenamento = criarArmazenamentoFalso({
      'sctec.token': TOKEN_VALIDO,
      'sctec.usuario': JSON.stringify(ANA),
    });

    const auth = criarService(armazenamento);

    expect(auth.usuario()?.nome).toBe('Ana');
  });

  it('sessão corrompida: o app abre deslogado e limpa o que estava quebrado', () => {
    const armazenamento = criarArmazenamentoFalso({
      'sctec.token': TOKEN_VALIDO,
      'sctec.usuario': '{ isto não é JSON',
    });

    const auth = criarService(armazenamento);

    expect(auth.estaLogado()).toBeFalse();
    expect(armazenamento.getItem('sctec.usuario')).toBeNull();
  });

  it('logout apaga a sessão do armazenamento', () => {
    const armazenamento = criarArmazenamentoFalso({
      'sctec.token': TOKEN_VALIDO,
      'sctec.usuario': JSON.stringify(ANA),
    });

    criarService(armazenamento).logout();

    expect(armazenamento.getItem('sctec.token')).toBeNull();
  });
});
