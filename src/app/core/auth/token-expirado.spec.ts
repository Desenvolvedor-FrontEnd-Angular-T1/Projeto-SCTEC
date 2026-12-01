// token-expirado.spec.ts - testa a função que decide se o JWT ainda vale.
import { tokenExpirado } from './auth-service';

// Monta um JWT falso: header.payload.assinatura (só o payload importa aqui)
function criarToken(exp: number): string {
  return `x.${btoa(JSON.stringify({ exp }))}.y`;
}

describe('tokenExpirado', () => {
  const AGORA = new Date('2026-12-01T20:00:00Z');
  const agoraEmSegundos = AGORA.getTime() / 1000;

  beforeEach(() => {
    jasmine.clock().install();
    jasmine.clock().mockDate(AGORA); // relógio parado: o teste não muda com o dia
  });

  afterEach(() => jasmine.clock().uninstall());

  it('token com validade no futuro NÃO está expirado', () => {
    // TODO 6: use criarToken() e o relógio parado
    // Código esperado (escreva você mesmo, sem copiar e colar):
    //   expect(tokenExpirado(criarToken(agoraEmSegundos + 60))).toBeFalse();
    expect(tokenExpirado(criarToken(agoraEmSegundos + 60))).toBeFalse();
    // fail('TODO 6: escreva este teste');
  });

  it('token com validade no passado está expirado', () => {
    // TODO 6: use criarToken() e o relógio parado
    // Código esperado (escreva você mesmo, sem copiar e colar):
    expect(tokenExpirado(criarToken(agoraEmSegundos - 60))).toBeTrue();
    // fail('TODO 6: escreva este teste');
  });

  it('texto que não é um JWT é tratado como expirado', () => {
    // TODO 6: use criarToken() e o relógio parado
    // Código esperado (escreva você mesmo, sem copiar e colar):
      expect(tokenExpirado('isto-nao-e-um-token')).toBeTrue();
    // fail('TODO 6: escreva este teste');
  });
});
