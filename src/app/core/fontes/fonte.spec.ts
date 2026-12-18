// fontes.spec.ts - TESTE DE CONTRATO: a mesma exigência vale para toda fonte (princípio L).
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Type } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Curso } from '@shared/models/curso';
import { CURSOS_FALSOS } from '../../../testing/cursos-falsos';
import { FonteDeCursos } from './fonte-de-cursos';
import { FonteOficinas } from './fonte-oficinas';
import { FonteParceiro } from './fonte-parceiro';
import { FontePortal } from './fonte-portal';
import { FONTES_DE_CURSOS } from './fontes-de-cursos';

function preparar(): HttpTestingController {
  TestBed.configureTestingModule({
    providers: [provideHttpClient(), provideHttpClientTesting()],
  });
  return TestBed.inject(HttpTestingController);
}

describe('fontes de cursos', () => {
  it('FontePortal busca o catálogo do portal', () => {
    const api = preparar();
    let recebidos: Curso[] = [];

    TestBed.inject(FontePortal)
      .listar()
      .subscribe((cursos) => (recebidos = cursos));
    api.expectOne('api/cursos.json').flush(CURSOS_FALSOS);

    expect(recebidos).toEqual(CURSOS_FALSOS);
  });

  it('FonteParceiro entrega cursos já no nosso formato', () => {
    const api = preparar();
    let nomes: string[] = [];

    TestBed.inject(FonteParceiro)
      .listar()
      .subscribe((cursos) => (nomes = cursos.map((curso) => curso.nome)));
    api.expectOne('api/cursos-parceiro.json').flush([{ code: 1, title: 'Nuvem' }]);

    expect(nomes).toEqual(['Nuvem']);
  });

  it('as oficinas fazem parte do catálogo', () => {
    preparar();

    const fontes = TestBed.inject(FONTES_DE_CURSOS);

    expect(fontes.some((fonte) => fonte instanceof FonteOficinas)).toBeTrue();
  });

  const casos: [string, Type<FonteDeCursos>, string][] = [
    ['FontePortal', FontePortal, 'api/cursos.json'],
    ['FonteParceiro', FonteParceiro, 'api/cursos-parceiro.json'],
    ['FonteOficinas', FonteOficinas, 'api/oficinas.json'],
  ];

  for (const [nome, classe, endereco] of casos) {
    it(`contrato · ${nome}: origem vazia vira lista vazia`, () => {
      const api = preparar();
      let recebido: Curso[] | undefined;

      TestBed.inject(classe)
        .listar()
        .subscribe((cursos) => (recebido = cursos));
      api.expectOne(endereco).flush([]);

      expect(recebido).toEqual([]);
    });
  }
});
