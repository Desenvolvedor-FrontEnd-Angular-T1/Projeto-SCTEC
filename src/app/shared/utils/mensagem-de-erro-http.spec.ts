import { SEM_CONEXAO, mensagemDeErroHttp } from './mensagem-de-erro-http';

const PADRAO = 'Não foi possível salvar.';

describe('mensagemDeErroHttp', () => {
  it('status 0: a pessoa está sem conexão', () => {
    expect(mensagemDeErroHttp(0, PADRAO)).toBe(SEM_CONEXAO);
  });

  it('status 500: avisa que a falha é do servidor', () => {
    expect(mensagemDeErroHttp(500, PADRAO)).toContain('O servidor falhou');
  });

  it('outros erros usam a mensagem padrão', () => {
    expect(mensagemDeErroHttp(404, PADRAO)).toBe(PADRAO);
    expect(mensagemDeErroHttp(undefined, PADRAO)).toBe(PADRAO);
  });
});
