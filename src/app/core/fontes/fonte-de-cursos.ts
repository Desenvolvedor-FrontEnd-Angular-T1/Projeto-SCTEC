// fonte-de-cursos.ts - PRINCÍPIO D (inversão de dependência).
// O CursoService depende desta ABSTRAÇÃO, e não de um endereço ou formato específico.
import { Observable } from 'rxjs';
import { Curso } from '@shared/models/curso';

export abstract class FonteDeCursos {
  /** true: sem ela não há catálogo (o erro aparece na tela). false: é um extra. */
  abstract readonly obrigatoria: boolean;

  /** CONTRATO: emite SEMPRE uma lista (vazia quando não há cursos). Nunca null. */
  abstract listar(): Observable<Curso[]>;
}
