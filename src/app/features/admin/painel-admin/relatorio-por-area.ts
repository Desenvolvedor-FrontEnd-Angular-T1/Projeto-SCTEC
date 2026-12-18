import { Curso } from '@shared/models/curso';
import { formatarQuantidade } from '@shared/utils/formatar-quantidade';

interface ResumoDaArea {
  area: string;
  quantidade: number;
  horas: number;
}

export function relatorioPorArea(cursos: Curso[]): string[] {
  return agruparPorArea(cursos)
    .sort((a, b) => b.horas - a.horas)
    .map(descrever);
}

function agruparPorArea(cursos: Curso[]): ResumoDaArea[] {
  const areas = new Map<string, ResumoDaArea>();
  for (const { area, cargaHoraria } of cursos) {
    const resumo = areas.get(area) ?? { area, quantidade: 0, horas: 0 };
    areas.set(area, {
      area,
      quantidade: resumo.quantidade + 1,
      horas: resumo.horas + cargaHoraria,
    });
  }
  return [...areas.values()];
}

function descrever({ area, quantidade, horas }: ResumoDaArea): string {
  return `${area}: ${formatarQuantidade(quantidade, 'curso', 'cursos')} · ${horas} h`;
}
