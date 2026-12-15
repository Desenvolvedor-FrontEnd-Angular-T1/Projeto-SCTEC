// curso-parceiro-adapter.ts - PADRÃO ADAPTER (estrutural).
// A API do parceiro fala outro "idioma". O adapter traduz para o NOSSO Curso.
// TODO S10.3 (ADAPTER):
//   a) id           = BASE_ID_PARCEIRO + code   (para não repetir os ids do portal)
//   b) nome <- title | area <- track | descricao <- summary | imagem <- coverUrl
//   c) nivel        = NIVEL_POR_DIFICULDADE[difficulty]
//   d) cargaHoraria = Math.round(workloadMinutes / MINUTOS_POR_HORA)
import { Curso, NivelCurso } from '@shared/models/curso';

export interface CursoParceiro {
  code: number;
  title: string;
  track: string;
  difficulty: 'basic' | 'intermediate' | 'advanced';
  workloadMinutes: number;
  summary: string;
  coverUrl: string;
}

export const BASE_ID_PARCEIRO = 1000;
const MINUTOS_POR_HORA = 60;

const NIVEL_POR_DIFICULDADE: Record<CursoParceiro['difficulty'], NivelCurso> = {
  basic: 'Iniciante',
  intermediate: 'Intermediário',
  advanced: 'Avançado',
};

export function deCursoParceiro(parceiro: CursoParceiro): Curso {
  return {
    id: BASE_ID_PARCEIRO + parceiro.code,
    nome: parceiro.title,
    area: parceiro.track,
    nivel: NIVEL_POR_DIFICULDADE[parceiro.difficulty],
    cargaHoraria: Math.round(parceiro.workloadMinutes / MINUTOS_POR_HORA),
    imagem: parceiro.coverUrl,
    descricao: parceiro.summary,
  };
}
