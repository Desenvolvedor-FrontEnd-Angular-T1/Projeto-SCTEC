// curso-builder.spec.ts - o construtor de dados de teste também é testado.
import { umCurso } from './curso-builder';

describe('CursoBuilder', () => {
  it('sem nenhum ajuste, entrega um curso completo', () => {
    const curso = umCurso().construir();

    expect(curso.nome).toBe('Curso de teste');
    expect(curso.nivel).toBe('Iniciante');
  });

  it('troca somente o que foi pedido', () => {
    const curso = umCurso().comNome('Angular').construir();

    expect(curso.nome).toBe('Angular');
    expect(curso.cargaHoraria).toBe(40);
  });

  it('permite encadear várias escolhas', () => {
    const curso = umCurso().comId(7).comNivel('Avançado').comCargaHoraria(160).construir();

    expect(curso).toEqual(
      jasmine.objectContaining({ id: 7, nivel: 'Avançado', cargaHoraria: 160 }),
    );
  });

  it('cada construir() entrega um objeto novo', () => {
    const construtor = umCurso();

    expect(construtor.construir()).not.toBe(construtor.construir());
  });
});
