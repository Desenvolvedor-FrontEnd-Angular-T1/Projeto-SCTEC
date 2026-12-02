// app.spec.ts - TESTE do componente raiz. Roda com: ng test
// O App usa o Header, e o Header usa Store, Router e HttpClient (pelo AuthService).
// No teste, quem entrega essas dependências é o TestBed.
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideState, provideStore } from '@ngrx/store';
import { cursosFeature } from '@core/state/cursos.feature';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [
        provideRouter([]),
        provideStore(),
        provideState(cursosFeature),
        provideHttpClient(),
        provideHttpClientTesting(), // nenhuma requisição sai de verdade
      ],
    }).compileComponents();
  });

  it('deve criar o app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('deve mostrar o título no cabeçalho', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const html = fixture.nativeElement as HTMLElement;
    expect(html.querySelector('.marca strong')?.textContent).toContain('Portal do Aluno');
  });
});
