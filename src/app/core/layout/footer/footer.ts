// footer.ts - RODAPÉ do site (core/layout). Criado com: ng g c core/layout/footer
import { Component } from '@angular/core';
import { environment } from '@env/environment';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  protected readonly ano = new Date().getFullYear();
  // Semana 7 · Aula 3: mostra em qual AMBIENTE o app está rodando (desenvolvimento ou produção)
  protected readonly ambiente = environment.nome;
}
