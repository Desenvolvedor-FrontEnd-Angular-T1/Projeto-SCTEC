// criar-curso.ts - REGRA que monta um curso novo, separada da tela.
import { Curso } from '@shared/models/curso';

export type DadosDoCurso = Omit<Curso, 'id' | 'imagem'>;

export function criarCurso(dados: DadosDoCurso, id: number): Curso {
  return { ...dados, id, imagem: `https://picsum.photos/seed/${id}/800/450` };
}
