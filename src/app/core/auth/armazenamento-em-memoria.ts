// armazenamento-em-memoria.ts - um Storage que vive só enquanto a página está aberta.
// É o "plano B" para quando o navegador bloqueia o localStorage.
export class ArmazenamentoEmMemoria implements Storage {
  private readonly dados = new Map<string, string>();

  get length(): number {
    return this.dados.size;
  }

  clear(): void {
    this.dados.clear();
  }

  getItem(chave: string): string | null {
    return this.dados.get(chave) ?? null;
  }

  key(posicao: number): string | null {
    return [...this.dados.keys()][posicao] ?? null;
  }

  removeItem(chave: string): void {
    this.dados.delete(chave);
  }

  setItem(chave: string, valor: string): void {
    this.dados.set(chave, valor);
  }
}
