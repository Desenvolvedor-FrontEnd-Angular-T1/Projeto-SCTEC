// comando.ts - PADRÃO COMMAND (comportamental): uma ação guardada em um objeto,
// que sabe ser executada e desfeita.
export interface Comando {
  executar(): void;
  desfazer(): void;
}
