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
    expect(tokenExpirado(criarToken(agoraEmSegundos + 60))).toBeFalse();
  });

  it('token com validade no passado está expirado', () => {
    expect(tokenExpirado(criarToken(agoraEmSegundos - 60))).toBeTrue();
  });

  it('texto que não é um JWT é tratado como expirado', () => {
    expect(tokenExpirado('isto-nao-e-um-token')).toBeTrue();
  });
});

// Sem relógio falso: o "agora" entra como parâmetro. Teste mais curto e mais claro.
describe('tokenExpirado com "agora" informado', () => {
  it('vale enquanto "agora" é anterior à validade', () => {
    expect(tokenExpirado(criarToken(1000), 999_000)).toBeFalse();
  });

  it('expira quando "agora" passa da validade', () => {
    expect(tokenExpirado(criarToken(1000), 1_001_000)).toBeTrue();
  });
});
