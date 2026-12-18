// curso-service.spec.ts - o service junta QUALQUER lista de fontes. Nenhum HTTP aqui.
import { TestBed } from '@angular/core/testing';
import { Observable, of, throwError } from 'rxjs';
import { FonteDeCursos } from '@core/fontes/fonte-de-cursos';
import { FONTES_DE_CURSOS } from '@core/fontes/fontes-de-cursos';
import { Curso } from '@shared/models/curso';
import { umCurso } from '../../../testing/curso-builder';
import { CursoService } from './curso-service';

function fonte(resposta: Observable<Curso[]>, obrigatoria = false): FonteDeCursos {
  return { obrigatoria, listar: () => resposta };
}

const falha = () => throwError(() => ({ status: 500 }));

function listarCom(fontes: FonteDeCursos[]) {
  TestBed.configureTestingModule({
    providers: [{ provide: FONTES_DE_CURSOS, useValue: fontes }],
  });
  const resultado = { nomes: [] as string[], status: 0 };
  TestBed.inject(CursoService)
    .listar()
    .subscribe({
      next: (cursos) => (resultado.nomes = cursos.map((curso) => curso.nome)),
      error: (erro) => (resultado.status = erro.status),
    });
  return resultado;
}

const A = fonte(of([umCurso().comNome('A').construir()]), true);
const B = fonte(of([umCurso().comNome('B').construir()]));
const C = fonte(of([umCurso().comNome('C').construir()]));

describe('CursoService + fontes', () => {
  it('junta os cursos de todas as fontes, na ordem', () => {
    expect(listarCom([A, B]).nomes).toEqual(['A', 'B']);
  });

  it('aceita uma fonte nova sem mudar o service', () => {
    expect(listarCom([A, B, C]).nomes).toEqual(['A', 'B', 'C']);
  });

  it('repassa o erro de uma fonte obrigatória', () => {
    expect(listarCom([fonte(falha(), true), B]).status).toBe(500);
  });

  it('ignora a falha de uma fonte opcional', () => {
    expect(listarCom([A, fonte(falha())]).nomes).toEqual(['A']);
  });
});
