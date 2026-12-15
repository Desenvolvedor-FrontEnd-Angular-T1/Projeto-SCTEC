import { CursosFacade } from '@core/state/cursos-facade';
import { Component, computed, inject } from '@angular/core';
import { SharedModule, formatarQuantidade } from '@shared';

// TODO S10.6: use a CursosFacade no lugar do Store.
@Component({
  selector: 'app-minhas-inscricoes',
  imports: [SharedModule],
  templateUrl: './minhas-inscricoes.html',
  styleUrl: './minhas-inscricoes.scss',
})
export class MinhasInscricoes {
  private facade = inject(CursosFacade);

  protected readonly cursos = this.facade.cursosInscritos;
  protected readonly total = this.facade.totalInscritos;
  protected readonly cargaHoraria = this.facade.cargaHorariaTotal;

  protected readonly totalEmTexto = computed(() =>
    formatarQuantidade(this.total(), 'curso', 'cursos'),
  );

  cancelar(cursoId: number): void {
    this.facade.cancelar(cursoId);
  }
}
