import { formatarQuantidade } from './formatar-quantidade';

describe('formatarQuantidade', () => {
  it('usa o singular quando é 1', () => {
    expect(formatarQuantidade(1, 'curso', 'cursos')).toBe('1 curso');
  });

  it('usa o plural quando é mais de 1', () => {
    expect(formatarQuantidade(3, 'curso', 'cursos')).toBe('3 cursos');
  });
});
