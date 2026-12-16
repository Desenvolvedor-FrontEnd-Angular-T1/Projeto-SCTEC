// cartao-curso.spec.ts - apresentacional é fácil de testar: entra dado, sai evento.
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ANGULAR } from '../../../../testing/cursos-falsos';
import { CartaoCurso } from './cartao-curso';

describe('CartaoCurso (apresentacional)', () => {
  let fixture: ComponentFixture<CartaoCurso>;
  let tela: HTMLElement;

  beforeEach(async () => {
    fixture = TestBed.createComponent(CartaoCurso);
    fixture.componentRef.setInput('curso', ANGULAR);
    tela = fixture.nativeElement as HTMLElement;
    await fixture.whenStable();
  });

  const botao = () => tela.querySelector<HTMLButtonElement>('button');

  it('mostra o nome e a carga horária', () => {
    expect(tela.textContent).toContain(ANGULAR.nome);
    expect(tela.textContent).toContain('120 h');
  });

  it('avisa que a pessoa quer se inscrever', () => {
    let pedido = 0;
    fixture.componentInstance.inscrever.subscribe((id) => (pedido = id));

    botao()?.click();

    expect(pedido).toBe(ANGULAR.id);
  });

  it('quando inscrito, oferece o cancelamento', async () => {
    let pedido = 0;
    fixture.componentInstance.cancelar.subscribe((id) => (pedido = id));
    fixture.componentRef.setInput('inscrito', true);
    await fixture.whenStable();

    botao()?.click();

    expect(tela.textContent).toContain('Inscrito');
    expect(pedido).toBe(ANGULAR.id);
  });

  it('o botão diz de qual curso é', () => {
    expect(botao()?.getAttribute('aria-label')).toBe('Inscrever em ' + ANGULAR.nome);
  });
});
