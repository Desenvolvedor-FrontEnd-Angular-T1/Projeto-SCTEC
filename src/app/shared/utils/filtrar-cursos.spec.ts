// filtrar-cursos.spec.ts - A busca de cursos nasce AQUI: o teste vem antes do código (TDD).
import { ANGULAR, CURSOS_FALSOS, DADOS } from '../../../testing/cursos-falsos';
import { filtrarCursos } from './filtrar-cursos';

describe('filtrarCursos', () => {
  it('sem termo, devolve todos os cursos', () => {
    expect(filtrarCursos(CURSOS_FALSOS, '')).toEqual(CURSOS_FALSOS);
  });

  it('encontra pelo nome, sem diferenciar maiúsculas', () => {
    expect(filtrarCursos(CURSOS_FALSOS, 'ANGULAR')).toEqual([ANGULAR]);
  });

  it('ignora acentos: "analise" encontra "Análise"', () => {
    expect(filtrarCursos(CURSOS_FALSOS, 'analise')).toEqual([DADOS]);
  });

  it('encontra pela área', () => {
    expect(filtrarCursos(CURSOS_FALSOS, 'front')).toEqual([ANGULAR]);
  });

  it('ignora espaços sobrando', () => {
    expect(filtrarCursos(CURSOS_FALSOS, '  python  ')).toEqual([DADOS]);
  });

  it('devolve lista vazia quando nada combina', () => {
    expect(filtrarCursos(CURSOS_FALSOS, 'cobol')).toEqual([]);
  });
});
