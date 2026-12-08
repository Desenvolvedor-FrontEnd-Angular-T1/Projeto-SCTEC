// criar-curso.spec.ts - sem TestBed, sem tela, sem Store: só entrada e saída.
import { DadosDoCurso, criarCurso } from './criar-curso';

const DADOS: DadosDoCurso = {
  nome: 'Angular Avançado',
  area: 'Front-End',
  nivel: 'Avançado',
  cargaHoraria: 40,
  descricao: 'Padrões de projeto.',
};

describe('criarCurso', () => {
  it('usa o id recebido', () => {
    expect(criarCurso(DADOS, 10).id).toBe(10);
  });

  it('mantém os dados digitados no formulário', () => {
    expect(criarCurso(DADOS, 10)).toEqual(jasmine.objectContaining(DADOS));
  });

  it('gera uma imagem de capa a partir do id', () => {
    expect(criarCurso(DADOS, 10).imagem).toBe('https://picsum.photos/seed/10/800/450');
  });
});
