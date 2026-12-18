import { HttpClient } from '@angular/common/http';
import { Service, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { CursoParceiro, deCursoParceiro } from '@core/adapters/curso-parceiro-adapter';
import { environment } from '@env/environment';
import { Curso } from '@shared/models/curso';
import { FonteDeCursos } from './fonte-de-cursos';

@Service()
export class FonteParceiro extends FonteDeCursos {
  private http = inject(HttpClient);
  readonly obrigatoria = false;

  listar(): Observable<Curso[]> {
    return this.http
      .get<CursoParceiro[]>(environment.apiCursosParceiro)
      .pipe(map((lista) => lista.map(deCursoParceiro)));
  }
}
