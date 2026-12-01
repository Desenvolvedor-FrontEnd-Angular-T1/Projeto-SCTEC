// cursos.feature.spec.ts - TESTES do reducer e dos selectors.
// São funções PURAS: não precisam de TestBed, tela nem internet. Rápidos e confiáveis.
import { ANGULAR, CURSOS_FALSOS, DADOS } from '../../../testing/cursos-falsos';
import { CursosActions } from './cursos.actions';
import { CursosState, cursosFeature, estadoInicial } from './cursos.feature';

describe('reducer de cursos', () => {
  const reducer = cursosFeature.reducer;

  it('carregar: liga o carregando e limpa o erro', () => {
    const antes: CursosState = { ...estadoInicial, erro: 'falhou' };

    const depois = reducer(antes, CursosActions.carregar());

    expect(depois.carregando).toBeTrue();
    expect(depois.erro).toBeNull();
  });

  it('carregarSucesso: guarda a lista e desliga o carregando', () => {
    const antes: CursosState = { ...estadoInicial, carregando: true };

    const depois = reducer(antes, CursosActions.carregarSucesso({ cursos: CURSOS_FALSOS }));

    expect(depois.lista).toEqual(CURSOS_FALSOS);
    expect(depois.carregando).toBeFalse();
  });

  it('inscrever: adiciona o id sem alterar o estado anterior', () => {
    // Arrange (preparar)
    const antes: CursosState = { ...estadoInicial, inscritos: [1] };
    // Act (agir)
    const depois = reducer(antes, CursosActions.inscrever({ cursoId: 2 }));
    // Assert (verificar)
    expect(depois.inscritos).toEqual([1, 2]);
    expect(antes.inscritos).toEqual([1]); // imutabilidade
  });

  it('inscrever duas vezes não duplica', () => {
    const antes: CursosState = { ...estadoInicial, inscritos: [1] };

    const depois = reducer(antes, CursosActions.inscrever({ cursoId: 1 }));

    expect(depois).toBe(antes); // o MESMO objeto: nada mudou
  });

  it('cancelarInscricao: remove só o id informado', () => {
    const antes: CursosState = { ...estadoInicial, inscritos: [1, 2] };

    const depois = reducer(antes, CursosActions.cancelarInscricao({ cursoId: 1 }));

    expect(depois.inscritos).toEqual([2]);
  });
});

describe('selectors de cursos', () => {
  // projector = a função de cálculo do selector, sem precisar de Store
  it('selectCursosInscritos devolve só os cursos inscritos', () => {
    const resultado = cursosFeature.selectCursosInscritos.projector(CURSOS_FALSOS, [2]);

    expect(resultado).toEqual([DADOS]);
  });

  it('selectCargaHorariaTotal soma as horas', () => {
    const resultado = cursosFeature.selectCargaHorariaTotal.projector([ANGULAR, DADOS]);

    expect(resultado).toBe(200);
  });

  it('sem inscrições, a carga horária é zero', () => {
    expect(cursosFeature.selectCargaHorariaTotal.projector([])).toBe(0);
  });
});
