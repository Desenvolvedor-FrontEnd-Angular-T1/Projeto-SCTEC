// inscricoes-salvas.ts - como as inscrições são lidas do armazenamento.
export const CHAVE_INSCRICOES = 'sctec.inscricoes';

export function lerInscricoesSalvas(armazenamento: Storage): number[] {
  try {
    const salvas: unknown = JSON.parse(armazenamento.getItem(CHAVE_INSCRICOES) ?? '[]');
    return Array.isArray(salvas) ? (salvas as number[]) : [];
  } catch {
    return []; // texto corrompido: começa sem inscrições
  }
}
