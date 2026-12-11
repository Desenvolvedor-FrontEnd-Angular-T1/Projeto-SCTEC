import { ErrorHandler } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { AvisoService } from '@core/services/aviso-service';
import { appConfig } from '../../app.config';
import { MENSAGEM_ERRO_INESPERADO, TratadorGlobalDeErros } from './tratador-global-de-erros';

describe('TratadorGlobalDeErros', () => {
  let informar: jasmine.Spy;
  let tratador: TratadorGlobalDeErros;

  beforeEach(() => {
    informar = jasmine.createSpy('informar');
    spyOn(console, 'error');
    TestBed.configureTestingModule({
      providers: [TratadorGlobalDeErros, { provide: AvisoService, useValue: { informar } }],
    });
    tratador = TestBed.inject(TratadorGlobalDeErros);
  });

  it('registra o erro para quem programa', () => {
    const erro = new Error('falha');

    tratador.handleError(erro);

    expect(console.error).toHaveBeenCalledWith(erro);
  });

  it('avisa a pessoa com uma frase simples, sem código técnico', () => {
    tratador.handleError(new Error('TypeError: x is undefined'));

    expect(informar).toHaveBeenCalledOnceWith(MENSAGEM_ERRO_INESPERADO);
  });

  it('está registrado na configuração do app', () => {
    expect(appConfig.providers).toContain(
      jasmine.objectContaining({ provide: ErrorHandler, useClass: TratadorGlobalDeErros }),
    );
  });
});
