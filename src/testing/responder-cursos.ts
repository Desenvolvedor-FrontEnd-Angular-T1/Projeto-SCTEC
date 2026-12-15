// responder-cursos.ts - AJUDANTE de teste: responde os pedidos de catálogo.
// O catálogo do portal recebe os cursos informados; as outras fontes respondem lista vazia.
import { HttpTestingController } from '@angular/common/http/testing';
import { Curso } from '../app/shared/models/curso';

export function responderCursos(api: HttpTestingController, cursos: Curso[]): void {
  api.expectOne('api/cursos.json').flush(cursos);
  api
    .match((pedido) => pedido.url.startsWith('api/'))
    .filter((pedido) => !pedido.cancelled)
    .forEach((pedido) => pedido.flush([]));
}
