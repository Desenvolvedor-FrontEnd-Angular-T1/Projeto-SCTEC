// aviso-service.ts - o ÚNICO lugar do projeto que sabe como mostrar um aviso na tela.
import { Service, inject } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { DURACAO_AVISO_MS } from '@shared/constantes/duracao-aviso';

@Service()
export class AvisoService {
  private snackBar = inject(MatSnackBar);

  /** Aviso rápido: algo aconteceu ou precisa de atenção. */
  informar(mensagem: string): void {
    this.snackBar.open(mensagem, 'OK', { duration: DURACAO_AVISO_MS.CURTO });
  }

  /** Aviso mais demorado: uma ação importante foi concluída. */
  confirmar(mensagem: string): void {
    this.snackBar.open(mensagem, 'Fechar', { duration: DURACAO_AVISO_MS.LONGO });
  }

  /** Aviso com a chance de voltar atrás. */
  oferecerDesfazer(mensagem: string, aoDesfazer: () => void): void {
    this.snackBar
      .open(mensagem, 'Desfazer', { duration: DURACAO_AVISO_MS.LONGO })
      .onAction()
      .subscribe(() => aoDesfazer());
  }
}
