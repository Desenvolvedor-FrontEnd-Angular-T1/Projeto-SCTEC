// cep-service.ts - SERVICE de acesso à API viaCEP (Semana 5).
// Semana 6: mudou para core/services/ -> serviço GLOBAL do app (uma instância só, criada pelo @Service()).
import { HttpClient } from '@angular/common/http';
import { Service, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Endereco } from '@shared/models/endereco';

// TODO S9.2 (FORMATAÇÃO):
//   a) no package.json, em "scripts", acrescente:
//        "format": "prettier --write \"src/**/*.{ts,html,scss}\"",
//        "format:check": "prettier --check \"src/**/*.{ts,html,scss}\""
//   b) faça um commit, rode  npm run format  e leia o git diff
//   c) rode  npm run format:check  -> "All matched files use Prettier code style!"
@Service()
export class CepService {
  private http = inject(HttpClient);
  private readonly urlBase = 'https://viacep.com.br/ws';

  buscar(cep: string): Observable<Endereco> {
    return this.http.get<Endereco>(`${this.urlBase}/${cep}/json/`);
  }
}
