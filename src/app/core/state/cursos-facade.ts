// cursos-facade.ts - PADRÃO FACADE (estrutural): a "recepção" do estado de cursos.
// As páginas pedem o que precisam aqui, sem conhecer Store, actions ou selectors.
import { Service, computed, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { Curso } from '@shared/models/curso';
import { carregarCursosSeVazio } from './carregar-cursos-se-vazio';
import { CursosActions } from './cursos.actions';
import { cursosFeature } from './cursos.feature';

@Service()
export class CursosFacade {
  private store = inject(Store);

  readonly cursos = this.store.selectSignal(cursosFeature.selectLista);
  readonly carregando = this.store.selectSignal(cursosFeature.selectCarregando);
  readonly erro = this.store.selectSignal(cursosFeature.selectErro);
  readonly cursosInscritos = this.store.selectSignal(cursosFeature.selectCursosInscritos);
  readonly totalInscritos = this.store.selectSignal(cursosFeature.selectTotalInscritos);
  readonly cargaHorariaTotal = this.store.selectSignal(cursosFeature.selectCargaHorariaTotal);

  private readonly inscritos = this.store.selectSignal(cursosFeature.selectInscritos);
  private readonly idsInscritos = computed(() => new Set(this.inscritos()));

  carregarSeVazio(): void {
    carregarCursosSeVazio(this.store);
  }

  recarregar(): void {
    this.store.dispatch(CursosActions.carregar());
  }

  inscrever(cursoId: number): void {
    this.store.dispatch(CursosActions.inscrever({ cursoId }));
  }

  cancelar(cursoId: number): void {
    this.store.dispatch(CursosActions.cancelarInscricao({ cursoId }));
  }

  adicionar(curso: Curso): void {
    this.store.dispatch(CursosActions.adicionarCurso({ curso }));
  }

  estaInscrito(cursoId: number): boolean {
    return this.idsInscritos().has(cursoId);
  }
}
