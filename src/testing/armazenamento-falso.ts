// armazenamento-falso.ts - um "localStorage" que vive só na memória do teste.
export function criarArmazenamentoFalso(inicial: Record<string, string> = {}): Storage {
  const dados = new Map(Object.entries(inicial));

  return {
    get length() {
      return dados.size;
    },
    clear: () => dados.clear(),
    getItem: (chave) => dados.get(chave) ?? null,
    key: (posicao) => [...dados.keys()][posicao] ?? null,
    removeItem: (chave) => void dados.delete(chave),
    setItem: (chave, valor) => void dados.set(chave, valor),
  };
}
