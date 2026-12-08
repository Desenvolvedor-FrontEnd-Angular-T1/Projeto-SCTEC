// formatar-quantidade.ts - "1 curso", "2 cursos".
export function formatarQuantidade(quantidade: number, singular: string, plural: string): string {
  const palavra = quantidade === 1 ? singular : plural;
  return `${quantidade} ${palavra}`;
}
