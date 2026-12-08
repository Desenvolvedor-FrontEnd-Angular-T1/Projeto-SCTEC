import { DURACAO_AVISO_MS } from './duracao-aviso';

describe('DURACAO_AVISO_MS', () => {
  it('o aviso curto fica 3 segundos na tela', () => {
    expect(DURACAO_AVISO_MS.CURTO).toBe(3000);
  });

  it('o aviso longo fica 4 segundos na tela', () => {
    expect(DURACAO_AVISO_MS.LONGO).toBe(4000);
  });
});
