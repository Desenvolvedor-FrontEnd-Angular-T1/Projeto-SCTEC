// criar-armazenamento.ts - PADRÃO FACTORY (criação).
// Quem pede um armazenamento não precisa saber QUAL classe vai receber.
import { ArmazenamentoEmMemoria } from './armazenamento-em-memoria';

const CHAVE_DE_TESTE = 'sctec.teste';

export function criarArmazenamento(origem: () => Storage): Storage {
  try {
    const armazenamento = origem();
    armazenamento.setItem(CHAVE_DE_TESTE, 'ok');
    armazenamento.removeItem(CHAVE_DE_TESTE);
    return armazenamento;
  } catch {
    return new ArmazenamentoEmMemoria();
  }
}
