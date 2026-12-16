// cartao-curso.ts - COMPONENTE APRESENTACIONAL (arquitetural).
// Só recebe dados (input) e avisa o que a pessoa fez (output). Não conhece Store nem Facade.
// TODO S10.5 (CONTAINER x APRESENTACIONAL):
//   a) mova o <mat-card> de lista-cursos.html para cartao-curso.html
//   b) troque curso. por curso(). e estaInscrito(curso.id) por inscrito()
//   c) os botões emitem: inscrever.emit(curso().id) e cancelar.emit(curso().id)
//   d) mova os estilos .curso e .carga para cartao-curso.scss
//   e) em lista-cursos.html, use <app-cartao-curso ... /> dentro do @for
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
