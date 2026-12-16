// inscricoes-salvas.spec.ts - salvar (observer) e restaurar.
import { TestBed } from '@angular/core/testing';
import { Action, Store } from '@ngrx/store';
import { of } from 'rxjs';
import { criarArmazenamentoFalso } from '../../../testing/armazenamento-falso';
import { CursosActions } from './cursos.actions';
import { salvarInscricoes } from './cursos.effects';
import { cursosFeature, estadoInicial } from './cursos.feature';
import { CHAVE_INSCRICOES, lerInscricoesSalvas } from './inscricoes-salvas';

describe('effect salvarInscricoes (observer)', () => {
  function observar(action: Action, ids: number[]): Storage {
    const armazenamento = criarArmazenamentoFalso();
    const store = { select: () => of(ids) } as unknown as Store;
    TestBed.runInInjectionContext(() =>
      salvarInscricoes(of(action), store, armazenamento).subscribe(),
    );
    return armazenamento;
  }

  it('grava a lista quando acontece uma inscrição', () => {
    const armazenamento = observar(CursosActions.inscrever({ cursoId: 2 }), [1, 2]);

    expect(armazenamento.getItem(CHAVE_INSCRICOES)).toBe('[1,2]');
  });

  it('grava a lista quando acontece um cancelamento', () => {
    const armazenamento = observar(CursosActions.cancelarInscricao({ cursoId: 2 }), [1]);

    expect(armazenamento.getItem(CHAVE_INSCRICOES)).toBe('[1]');
  });
});

describe('restaurar inscrições', () => {
  it('lê a lista que foi salva', () => {
    const armazenamento = criarArmazenamentoFalso({ [CHAVE_INSCRICOES]: '[3,5]' });

    expect(lerInscricoesSalvas(armazenamento)).toEqual([3, 5]);
  });

  it('devolve lista vazia quando não há nada ou o texto está quebrado', () => {
    expect(lerInscricoesSalvas(criarArmazenamentoFalso())).toEqual([]);
    expect(lerInscricoesSalvas(criarArmazenamentoFalso({ [CHAVE_INSCRICOES]: '[3,' }))).toEqual([]);
    expect(lerInscricoesSalvas(criarArmazenamentoFalso({ [CHAVE_INSCRICOES]: '{}' }))).toEqual([]);
  });

  it('o reducer coloca na Store o que foi restaurado', () => {
    const action = CursosActions.restaurarInscricoes({ cursoIds: [3, 5] });

    expect(cursosFeature.reducer(estadoInicial, action).inscritos).toEqual([3, 5]);
  });
});
