// ordenacao-cursos.spec.ts - uma regra por estratégia. O Builder (Aula 1) monta os dados.
import { umCurso } from '../../../testing/curso-builder';
import { IdOrdenacao, ORDENACOES, ordenarCursos } from './ordenacao-cursos';

const CURSOS = [
  umCurso().comNome('Redes').comCargaHoraria(60).comNivel('Avançado').construir(),
  umCurso().comNome('Angular').comCargaHoraria(120).comNivel('Intermediário').construir(),
  umCurso().comNome('Lógica').comCargaHoraria(40).comNivel('Iniciante').construir(),
];

const nomesEm = (ordem: IdOrdenacao) => ordenarCursos(CURSOS, ordem).map((curso) => curso.nome);

describe('ordenarCursos (strategy)', () => {
  it('oferece cinco opções', () => {
    expect(ORDENACOES.length).toBe(5);
  });

  it('ordena por nome', () => {
    expect(nomesEm('nome')).toEqual(['Angular', 'Lógica', 'Redes']);
  });

  it('ordena pela menor e pela maior carga horária', () => {
    expect(nomesEm('menor-carga')).toEqual(['Lógica', 'Redes', 'Angular']);
    expect(nomesEm('maior-carga')).toEqual(['Angular', 'Redes', 'Lógica']);
  });

  it('ordena do iniciante ao avançado', () => {
    expect(nomesEm('nivel')).toEqual(['Lógica', 'Angular', 'Redes']);
  });

  it('não altera a lista original', () => {
    ordenarCursos(CURSOS, 'nome');

    expect(CURSOS[0].nome).toBe('Redes');
  });
});
