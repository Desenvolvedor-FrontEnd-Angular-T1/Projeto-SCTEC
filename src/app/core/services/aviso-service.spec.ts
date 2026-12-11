import { TestBed } from '@angular/core/testing';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AvisoService } from './aviso-service';

describe('AvisoService', () => {
  let abrir: jasmine.Spy;
  let aviso: AvisoService;

  beforeEach(() => {
    abrir = jasmine.createSpy('open');
    TestBed.configureTestingModule({
      providers: [{ provide: MatSnackBar, useValue: { open: abrir } }],
    });
    aviso = TestBed.inject(AvisoService);
  });

  it('informar() usa o aviso curto', () => {
    aviso.informar('Olá');

    expect(abrir).toHaveBeenCalledOnceWith('Olá', 'OK', { duration: 3000 });
  });

  it('confirmar() usa o aviso longo', () => {
    aviso.confirmar('Salvo!');

    expect(abrir).toHaveBeenCalledOnceWith('Salvo!', 'Fechar', { duration: 4000 });
  });
});
