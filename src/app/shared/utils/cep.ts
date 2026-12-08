// cep.ts - regras de CEP em um lugar só.
export const TAMANHO_CEP = 8;

export function somenteNumeros(texto: string | null | undefined): string {
  return (texto ?? '').replace(/\D/g, '');
}

export function ehCepCompleto(cep: string): boolean {
  return somenteNumeros(cep).length === TAMANHO_CEP;
}
