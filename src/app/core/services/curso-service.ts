import { Service, inject } from '@angular/core';
import { Observable, catchError, forkJoin, map, of } from 'rxjs';
import { FonteDeCursos } from '@core/fontes/fonte-de-cursos';
import { FONTES_DE_CURSOS } from '@core/fontes/fontes-de-cursos';
import { Curso } from '@shared/models/curso';

@Service()
export class CursoService {
  private fontes = inject(FONTES_DE_CURSOS);

  listar(): Observable<Curso[]> {
    return forkJoin(this.fontes.map((fonte) => this.consultar(fonte))).pipe(
      map((listas) => listas.flat()),
    );
  }

  private consultar(fonte: FonteDeCursos): Observable<Curso[]> {
    return fonte.obrigatoria ? fonte.listar() : fonte.listar().pipe(catchError(() => of([])));
  }
}
