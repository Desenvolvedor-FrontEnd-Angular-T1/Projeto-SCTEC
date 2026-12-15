// carregar-cursos-se-vazio.ts - a Store funciona como cache: só busca se ainda não tem nada.
import { Store } from '@ngrx/store';
import { CursosActions } from './cursos.actions';
import { cursosFeature } from './cursos.feature';

export function carregarCursosSeVazio(store: Store): void {
  const cursos = store.selectSignal(cursosFeature.selectLista);
  if (cursos().length === 0) {
    store.dispatch(CursosActions.carregar());
  }
}
