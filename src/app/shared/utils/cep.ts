// cep.ts - regras de CEP em um lugar só.
// TODO S9.3 (FUNÇÕES PEQUENAS):
//   a) somenteNumeros: tire tudo que não for número ->  .replace(/\D/g, '')
//   b) ehCepCompleto: verdadeiro quando houver exatamente TAMANHO_CEP números
//   c) use as duas dentro de shared/pipes/cep-pipe.ts
export const TAMANHO_CEP = 8;

export function somenteNumeros(texto: string | null | undefined): string {
    return (texto ?? '').replace(/\D/g, '');
}

export function ehCepCompleto(cep: string): boolean {
  return somenteNumeros(cep).length === TAMANHO_CEP;
}
