// curso-parceiro-adapter.spec.ts - a tradução campo a campo.
import { CursoParceiro, deCursoParceiro } from './curso-parceiro-adapter';

const NUVEM: CursoParceiro = {
  code: 1,
  title: 'Fundamentos de Nuvem',
  track: 'Infraestrutura',
  difficulty: 'basic',
  workloadMinutes: 2400,
  summary: 'Servidores e publicação.',
  coverUrl: 'https://picsum.photos/seed/nuvem/800/450',
};

describe('deCursoParceiro (adapter)', () => {
  it('traduz os nomes dos campos', () => {
    const curso = deCursoParceiro(NUVEM);

    expect(curso.nome).toBe('Fundamentos de Nuvem');
    expect(curso.area).toBe('Infraestrutura');
    expect(curso.descricao).toBe('Servidores e publicação.');
    expect(curso.imagem).toBe(NUVEM.coverUrl);
  });

  it('traduz a dificuldade para o nosso nível', () => {
    expect(deCursoParceiro(NUVEM).nivel).toBe('Iniciante');
    expect(deCursoParceiro({ ...NUVEM, difficulty: 'intermediate' }).nivel).toBe('Intermediário');
    expect(deCursoParceiro({ ...NUVEM, difficulty: 'advanced' }).nivel).toBe('Avançado');
  });

  it('converte minutos em horas', () => {
    expect(deCursoParceiro(NUVEM).cargaHoraria).toBe(40);
  });

  it('cria um id que não repete os ids do portal', () => {
    expect(deCursoParceiro(NUVEM).id).toBe(1001);
  });
});
