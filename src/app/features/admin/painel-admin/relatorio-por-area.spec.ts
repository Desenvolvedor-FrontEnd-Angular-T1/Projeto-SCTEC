// relatorio-por-area.spec.ts - TESTES DE CARACTERIZAÇÃO: registram o que o código já faz.
import { umCurso } from '../../../../testing/curso-builder';
import { ANGULAR, DADOS } from '../../../../testing/cursos-falsos';
import { relatorioPorArea } from './relatorio-por-area';

describe('relatorioPorArea', () => {
  it('sem cursos, o relatório é vazio', () => {
    expect(relatorioPorArea([])).toEqual([]);
  });

  it('soma por área e mostra primeiro a que tem mais horas', () => {
    const sql = umCurso().comId(3).comCargaHoraria(60).construir();

    const linhas = relatorioPorArea([DADOS, ANGULAR, { ...sql, area: 'Dados' }]);

    expect(linhas).toEqual(['Dados: 2 cursos · 140 h', 'Front-End: 1 curso · 120 h']);
  });

  it('não altera a lista recebida', () => {
    const cursos = [DADOS, ANGULAR];

    relatorioPorArea(cursos);

    expect(cursos).toEqual([DADOS, ANGULAR]);
  });
});
