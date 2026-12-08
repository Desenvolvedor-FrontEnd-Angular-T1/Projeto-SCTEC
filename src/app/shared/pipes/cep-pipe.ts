// cep-pipe.ts - PIPE PERSONALIZADO (Semana 5): "88010000" -> "88010-000" na hora de exibir.
// Semana 6: mudou de pipes/ para shared/pipes/ -> é reutilizável por qualquer feature.
// Semana 8: corrigido com TDD (antes, um CEP vazio aparecia como "-").
import { Pipe, PipeTransform } from '@angular/core';
import { ehCepCompleto, somenteNumeros } from '../utils/cep';

@Pipe({ name: 'cep' })
export class CepPipe implements PipeTransform {
  transform(valor: string | null | undefined): string {
    const texto = valor ?? '';
    if (!ehCepCompleto(texto)) {
      return texto; // não é um CEP completo: mostra como veio
    }
    const numeros = somenteNumeros(texto);
    return `${numeros.slice(0, 5)}-${numeros.slice(5)}`;
  }
}
