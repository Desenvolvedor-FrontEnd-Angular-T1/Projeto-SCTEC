// curso-builder.ts - PADRÃO BUILDER (criação).
// Monta um Curso passo a passo. O teste informa SÓ o que importa para ele.
//   umCurso().comNivel('Avançado').comCargaHoraria(160).construir()
import { Curso, NivelCurso } from '../app/shared/models/curso';

class CursoBuilder {
  private curso: Curso = {
    id: 1,
    nome: 'Curso de teste',
    area: 'Front-End',
    nivel: 'Iniciante',
    cargaHoraria: 40,
    imagem: 'https://picsum.photos/seed/teste/800/450',
    descricao: 'Descrição de teste.',
  };

  comId(id: number): this {
    this.curso.id = id;
    return this;
  }

  comNome(nome: string): this {
    this.curso.nome = nome;
    return this;
  }

  comNivel(nivel: NivelCurso): this {
    this.curso.nivel = nivel;
    return this;
  }

  comCargaHoraria(horas: number): this {
    this.curso.cargaHoraria = horas;
    return this;
  }

  construir(): Curso {
    return { ...this.curso };
  }
}

export function umCurso(): CursoBuilder {
  return new CursoBuilder();
}
