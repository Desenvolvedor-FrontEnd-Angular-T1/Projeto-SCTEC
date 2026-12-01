// filtrar-cursos.ts - FUNÇÃO PURA da busca (Semana 8). Os testes já existem: faça-os passar (TDD).
import { Curso } from '../models/curso';

export function filtrarCursos(cursos: Curso[], termo: string): Curso[] {
  // TODO 3 (parte B): troque o "return cursos" provisório.
    const busca = normalizar(termo);
    if (!busca) {
      return cursos;
    }
    return cursos.filter((curso) => normalizar(`${curso.nome} ${curso.area}`).includes(busca));
  
  // e crie, abaixo desta função:
    function normalizar(texto: string): string {
      return texto
        .normalize('NFD')               // separa a letra do acento
        .replace(/\p{Diacritic}/gu, '')  // remove o acento
        .trim()
        .toLowerCase();
    }
}
