// curso-service.ts - ACESSO À API de cursos (Semana 7 · Aula 1).
// O service só BUSCA os dados. Quem GUARDA os dados é a Store do NgRx.
import { HttpClient } from '@angular/common/http';
import { Service, inject } from '@angular/core';
import { Observable, catchError, forkJoin, map, of } from 'rxjs';
import { CursoParceiro, deCursoParceiro } from '@core/adapters/curso-parceiro-adapter';
import { Curso } from '@shared/models/curso';
import { environment } from '@env/environment';

@Service()
export class CursoService {
  private http = inject(HttpClient);
  private readonly url = environment.apiCursos;

  listar(): Observable<Curso[]> {
    return forkJoin([this.listarDoPortal(), this.listarDoParceiro()]).pipe(
      map(([portal, parceiro]) => [...portal, ...parceiro]),
    );
  }

  private listarDoPortal(): Observable<Curso[]> {
    return this.http.get<Curso[]>(this.url);
  }

  /** O parceiro é um extra: se ele falhar, o portal continua funcionando. */
  private listarDoParceiro(): Observable<Curso[]> {
    return this.http.get<CursoParceiro[]>(environment.apiCursosParceiro).pipe(
      map((lista) => lista.map(deCursoParceiro)),
      catchError(() => of([])),
    );
  }
}
