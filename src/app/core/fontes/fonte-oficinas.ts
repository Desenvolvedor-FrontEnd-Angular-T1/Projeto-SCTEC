// fonte-oficinas.ts - oficinas rápidas de carreira.
// TODO S10.4 (LSP): esta fonte QUEBRA o contrato. Quando não há oficinas, ela entrega null.
//   a) devolva sempre a lista recebida (vazia continua sendo lista)
//   b) depois de corrigir, registre FonteOficinas em fontes-de-cursos.ts
import { HttpClient } from '@angular/common/http';
import { Service, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { Curso } from '@shared/models/curso';
import { environment } from '@env/environment';
import { FonteDeCursos } from './fonte-de-cursos';

@Service()
export class FonteOficinas extends FonteDeCursos {
  private http = inject(HttpClient);
  readonly obrigatoria = false;

  listar(): Observable<Curso[]> {
    return this.http.get<Curso[]>(environment.apiOficinas);
  }
}
