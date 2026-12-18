// ordenacao-cursos.ts - PADRÃO STRATEGY (comportamental).
// Cada forma de ordenar é uma "estratégia" com o mesmo formato. Trocar de ordem = trocar de peça.
import { Curso, NivelCurso } from '@shared/models/curso';

export type IdOrdenacao = 'catalogo' | 'nome' | 'menor-carga' | 'maior-carga' | 'nivel';

export interface EstrategiaDeOrdenacao {
  id: IdOrdenacao;
  rotulo: string;
  comparar: (a: Curso, b: Curso) => number;
}

export const PESO_DO_NIVEL: Record<NivelCurso, number> = {
  Iniciante: 1,
  Intermediário: 2,
  Avançado: 3,
};

export const ORDENACOES: readonly EstrategiaDeOrdenacao[] = [
  { id: 'catalogo', rotulo: 'Ordem do catálogo', comparar: () => 0 },
  { id: 'nome', rotulo: 'Nome (A a Z)', comparar: (a, b) => a.nome.localeCompare(b.nome, 'pt-BR') },
  {
    id: 'menor-carga',
    rotulo: 'Menor carga horária',
    comparar: (a, b) => a.cargaHoraria - b.cargaHoraria,
  },
  {
    id: 'maior-carga',
    rotulo: 'Maior carga horária',
    comparar: (a, b) => b.cargaHoraria - a.cargaHoraria,
  },
  {
    id: 'nivel',
    rotulo: 'Nível (do iniciante ao avançado)',
    comparar: (a, b) => PESO_DO_NIVEL[a.nivel] - PESO_DO_NIVEL[b.nivel],
  },
];

export function ordenarCursos(cursos: Curso[], id: IdOrdenacao): Curso[] {
  const estrategia = ORDENACOES.find((opcao) => opcao.id === id) ?? ORDENACOES[0];
  return [...cursos].sort(estrategia.comparar);
}
