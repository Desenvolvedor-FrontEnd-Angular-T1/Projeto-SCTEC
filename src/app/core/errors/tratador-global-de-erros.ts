// tratador-global-de-erros.ts - todo erro que ninguém tratou cai aqui.
import { ErrorHandler, Service, inject } from '@angular/core';
import { AvisoService } from '@core/services/aviso-service';

export const MENSAGEM_ERRO_INESPERADO = 'Algo deu errado. Atualize a página e tente novamente.';

@Service({ autoProvided: false })
export class TratadorGlobalDeErros implements ErrorHandler {
  private aviso = inject(AvisoService);

  handleError(erro: unknown): void {
    console.error(erro);
    this.aviso.informar(MENSAGEM_ERRO_INESPERADO);
  }
}
