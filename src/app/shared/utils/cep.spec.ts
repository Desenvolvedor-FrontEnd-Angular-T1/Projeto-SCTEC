import { ehCepCompleto, somenteNumeros } from './cep';

describe('somenteNumeros', () => {
  it('remove traço, ponto e espaço', () => {
    expect(somenteNumeros(' 88.010-000 ')).toBe('88010000');
  });

  it('devolve texto vazio quando não há valor', () => {
    expect(somenteNumeros(null)).toBe('');
  });
});

describe('ehCepCompleto', () => {
  it('aceita um CEP com 8 números', () => {
    expect(ehCepCompleto('88010-000')).toBeTrue();
  });

  it('recusa um CEP incompleto', () => {
    expect(ehCepCompleto('8801')).toBeFalse();
  });
});
