// criar-armazenamento.spec.ts - a fábrica entrega um armazenamento que funciona.
import { criarArmazenamentoFalso } from '../../../testing/armazenamento-falso';
import { ArmazenamentoEmMemoria } from './armazenamento-em-memoria';
import { criarArmazenamento } from './criar-armazenamento';

describe('criarArmazenamento (factory)', () => {
  it('entrega o armazenamento do navegador quando ele funciona', () => {
    const doNavegador = criarArmazenamentoFalso();

    expect(criarArmazenamento(() => doNavegador)).toBe(doNavegador);
  });

  it('entrega um armazenamento em memória quando o acesso é bloqueado', () => {
    const resultado = criarArmazenamento(() => {
      throw new Error('SecurityError');
    });

    expect(resultado).toBeInstanceOf(ArmazenamentoEmMemoria);
  });

  it('entrega um armazenamento em memória quando não é possível gravar', () => {
    const cheio = criarArmazenamentoFalso();
    cheio.setItem = () => {
      throw new Error('QuotaExceededError');
    };

    expect(criarArmazenamento(() => cheio)).toBeInstanceOf(ArmazenamentoEmMemoria);
  });
});
