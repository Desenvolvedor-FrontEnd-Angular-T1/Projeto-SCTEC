// minhas-inscricoes.ts - NOVA PÁGINA (rota /inscricoes). Criada com:
//   ng g c features/inscricoes/minhas-inscricoes
// Ela não conversa com a lista de cursos: as duas leem a MESMA Store. É isso que é estado GLOBAL.
import { Component, computed, inject } from '@angular/core';
import { cancelarInscricao } from '@core/commands/cancelar-inscricao';
import { AvisoService } from '@core/services/aviso-service';
import { CursosFacade } from '@core/state/cursos-facade';
import { SharedModule, formatarQuantidade } from '@shared';

@Component({
  selector: 'app-minhas-inscricoes',
  imports: [SharedModule],
  templateUrl: './minhas-inscricoes.html',
  styleUrl: './minhas-inscricoes.scss',
})
export class MinhasInscricoes {
  private facade = inject(CursosFacade);
  private aviso = inject(AvisoService);

  protected readonly cursos = this.facade.cursosInscritos;
  protected readonly total = this.facade.totalInscritos;
  protected readonly cargaHoraria = this.facade.cargaHorariaTotal;

  protected readonly totalEmTexto = computed(() =>
    formatarQuantidade(this.total(), 'curso', 'cursos'),
  );

  cancelar(cursoId: number): void {
    const comando = cancelarInscricao(this.facade, cursoId);
    comando.executar();
    this.aviso.oferecerDesfazer('Inscrição cancelada.', () => comando.desfazer());
  }
}
