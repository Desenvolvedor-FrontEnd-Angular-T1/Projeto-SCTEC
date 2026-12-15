// mensagem-de-erro-http.ts - transforma o status HTTP em uma frase que a pessoa entende.
export const SEM_CONEXAO = 'Sem conexão. Verifique sua internet e tente novamente.';

export function mensagemDeErroHttp(status: number | undefined, padrao: string): string {
  if (status === 0) {
    return SEM_CONEXAO;
  }
  if (status !== undefined && status >= 500) {
    return `${padrao} O servidor falhou: tente novamente em instantes.`;
  }
  return padrao;
}
