import { TestBed } from '@angular/core/testing';
import { NgForm, NgModel } from '@angular/forms';
import { Contato } from './contato';

const campo = (invalid: boolean, touched: boolean) => ({ invalid, touched }) as NgModel;
const formulario = (submitted: boolean) => ({ submitted }) as NgForm;

describe('Contato · quando mostrar o erro', () => {
  let pagina: Contato;

  beforeEach(() => {
    pagina = TestBed.createComponent(Contato).componentInstance;
  });

  it('mostra quando o campo inválido foi tocado', () => {
    expect(pagina.mostrarErro(campo(true, true), formulario(false))).toBeTrue();
  });

  it('mostra quando o formulário foi enviado', () => {
    expect(pagina.mostrarErro(campo(true, false), formulario(true))).toBeTrue();
  });

  it('não mostra antes de a pessoa mexer', () => {
    expect(pagina.mostrarErro(campo(true, false), formulario(false))).toBeFalse();
  });

  it('não mostra quando o campo está válido', () => {
    expect(pagina.mostrarErro(campo(false, true), formulario(true))).toBeFalse();
  });
});
