// lista-cursos.ts - PÁGINA da feature cursos (rota /cursos).
// Semana 7 · Aula 1: os dados NÃO vêm mais do service direto. A página:
//   LÊ da Store com selectSignal(selector)   -> devolve um signal (igual aos da Semana 4)
//   AVISA a Store com dispatch(action)        -> o reducer/effect fazem o resto
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { CursosFacade } from '@core/state/cursos-facade';
import { Store } from '@ngrx/store';
import { carregarCursosSeVazio } from '@core/state/carregar-cursos-se-vazio';
import { CursosActions } from '@core/state/cursos.actions';
import { cursosFeature } from '@core/state/cursos.feature';
import { SharedModule, filtrarCursos } from '@shared';

// TODO S10.6 (USAR A FACADE): troque o Store por inject(CursosFacade) nesta página,
//   em minhas-inscricoes.ts, painel-admin.ts e header.ts.
@Component({
  selector: 'app-lista-cursos',
  imports: [SharedModule],
  templateUrl: './lista-cursos.html',
  styleUrl: './lista-cursos.scss',
})
export class ListaCursos implements OnInit {
  private facade = inject(CursosFacade);

  // LEITURA: a página só conhece a Facade
  protected readonly cursos = this.facade.cursos;
  protected readonly carregando = this.facade.carregando;
  protected readonly erro = this.facade.erro;

  // Semana 8: BUSCA. O que a pessoa digita é estado LOCAL (só esta página usa): signal.
  protected readonly termo = signal('');
  // dado DERIVADO: recalcula quando a lista ou o termo mudam
  protected readonly cursosFiltrados = computed(() => filtrarCursos(this.cursos(), this.termo()));

  buscar(termo: string): void {
    this.termo.set(termo);
  }

  ngOnInit(): void {
    this.facade.carregarSeVazio();
  }

  inscrever(cursoId: number): void {
    this.facade.inscrever(cursoId);
  }

  cancelar(cursoId: number): void {
    this.facade.cancelar(cursoId);
  }

  estaInscrito(cursoId: number): boolean {
    return this.facade.estaInscrito(cursoId);
  }

  tentarNovamente(): void {
    this.facade.recarregar();
  }
}
