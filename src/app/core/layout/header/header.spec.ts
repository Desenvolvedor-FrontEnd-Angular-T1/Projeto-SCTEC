// header.spec.ts - dependência pequena = teste pequeno (nem Store é preciso).
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { LEITOR_DE_INSCRICOES } from '@core/state/leitor-de-inscricoes';
import { Header } from './header';

describe('Header', () => {
  it('mostra o total usando só um LeitorDeInscricoes', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: LEITOR_DE_INSCRICOES, useValue: { totalInscritos: signal(3) } },
      ],
    });
    const fixture = TestBed.createComponent(Header);
    await fixture.whenStable();

    const link = (fixture.nativeElement as HTMLElement).querySelector('a[href="/inscricoes"]');

    expect(link?.getAttribute('aria-label')).toBe('Inscrições: 3');
  });
});
