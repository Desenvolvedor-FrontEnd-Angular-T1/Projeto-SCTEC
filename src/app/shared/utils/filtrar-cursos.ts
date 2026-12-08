// filtrar-cursos.ts - FUNÇÃO PURA da busca (Semana 8): mesma entrada, mesma saída.
import { Curso } from '../models/curso';


/**
 * Ignora acentos e maiúsculas porque quem busca no celular costuma digitar
 * "analise" e precisa encontrar "Análise".
 */
export function filtrarCursos(cursos: Curso[], termo: string): Curso[] {
  const busca = normalizar(termo);
  if (!busca) {
    return cursos;
  }
  return cursos.filter((curso) => normalizar(`${curso.nome} ${curso.area}`).includes(busca));
}

// "  Análise " -> "analise"
function normalizar(texto: string): string {
  return texto
    .normalize('NFD') // separa a letra do acento
    .replace(/\p{Diacritic}/gu, '') // remove o acento
    .trim()
    .toLowerCase();
}
