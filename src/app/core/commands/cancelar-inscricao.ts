// cancelar-inscricao.ts - o comando "cancelar inscrição".
import { CursosFacade } from '@core/state/cursos-facade';
import { Comando } from './comando';

type AcoesDeInscricao = Pick<CursosFacade, 'inscrever' | 'cancelar'>;

export function cancelarInscricao(facade: AcoesDeInscricao, cursoId: number): Comando {
  return {
    executar: () => facade.cancelar(cursoId),
    desfazer: () => facade.inscrever(cursoId),
  };
}
