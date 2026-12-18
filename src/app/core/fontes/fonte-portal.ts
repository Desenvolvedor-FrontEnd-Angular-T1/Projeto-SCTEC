import { HttpClient } from '@angular/common/http';
import { Service, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '@env/environment';
import { Curso } from '@shared/models/curso';
import { FonteDeCursos } from './fonte-de-cursos';

@Service()
export class FontePortal extends FonteDeCursos {
  private http = inject(HttpClient);
  readonly obrigatoria = true;

  listar(): Observable<Curso[]> {
    return this.http.get<Curso[]>(environment.apiCursos);
  }
}
