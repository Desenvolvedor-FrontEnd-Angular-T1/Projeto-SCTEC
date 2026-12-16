// lista-cursos.ts - PÁGINA da feature cursos (rota /cursos).
// Semana 10: a página conversa só com a CursosFacade.
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { IdOrdenacao, ORDENACOES, ordenarCursos } from '@shared/utils/ordenacao-cursos';
import { CursosFacade } from '@core/state/cursos-facade';
import { SharedModule, filtrarCursos } from '@shared';
import { CartaoCurso } from '../cartao-curso/cartao-curso';

@Component({
  selector: 'app-lista-cursos',
  imports: [SharedModule, CartaoCurso],
  templateUrl: './lista-cursos.html',
  styleUrl: './lista-cursos.scss',
})
export class ListaCursos implements OnInit {
  private facade = inject(CursosFacade);

  // LEITURA: a página só conhece a Facade
  protected readonly cursos = this.facade.cursos;
  protected readonly carregando = this.facade.carregando;
  protected readonly erro = this.facade.erro;
  protected readonly termo = signal('');

  buscar(termo: string): void {
    this.termo.set(termo);
  }

  protected readonly cursosFiltrados = computed(() => filtrarCursos(this.cursos(), this.termo()));
  protected readonly ordenacoes = ORDENACOES;
  protected readonly ordenacao = signal<IdOrdenacao>('catalogo');
  protected readonly cursosVisiveis = computed(() =>
    ordenarCursos(this.cursosFiltrados(), this.ordenacao()),
  );

  ordenarPor(ordem: IdOrdenacao): void {
    this.ordenacao.set(ordem);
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
