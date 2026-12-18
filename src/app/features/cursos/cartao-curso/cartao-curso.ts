// cartao-curso.ts - COMPONENTE APRESENTACIONAL (arquitetural).
// Só recebe dados (input) e avisa o que a pessoa fez (output). Não conhece Store nem Facade.
import { Component, input, output } from '@angular/core';
import { Curso, SharedModule } from '@shared';

@Component({
  selector: 'app-cartao-curso',
  imports: [SharedModule],
  templateUrl: './cartao-curso.html',
  styleUrl: './cartao-curso.scss',
})
export class CartaoCurso {
  readonly curso = input.required<Curso>();
  readonly inscrito = input(false);
  readonly prioridade = input(false);

  readonly inscrever = output<number>();
  readonly cancelar = output<number>();
}
