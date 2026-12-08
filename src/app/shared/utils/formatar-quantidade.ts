// formatar-quantidade.ts - "1 curso", "2 cursos".
// TODO S9.5 (FUNÇÃO REUTILIZÁVEL):
//   a) devolva a quantidade + a palavra certa (singular só quando for 1)
//   b) use em features/inscricoes/minhas-inscricoes (a tag do título)
//   c) corrija o bug da tela: com 1 inscrição aparece "1 cursos"
export function formatarQuantidade(quantidade: number, singular: string, plural: string): string {
  const palavra = quantidade === 1 ? singular : plural;
  return `${quantidade} ${palavra}`;
}

// export function escolherPalavra(quantidade: number, singular: string, plural: string): string {
//   return quantidade === 1 ? singular : plural;
// }

// export function formatarQuantidade(quantidade: number, singular: string, plural: string): string {
//   return `${quantidade} ${escolherPalavra(quantidade, singular, plural)}`;
// }