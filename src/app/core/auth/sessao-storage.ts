import { Service, inject } from '@angular/core';
import { Usuario } from '@shared/models/usuario';
import { ARMAZENAMENTO } from './armazenamento';

const CHAVE_TOKEN = 'sctec.token';
const CHAVE_USUARIO = 'sctec.usuario';

export interface Sessao {
  token: string;
  usuario: Usuario;
}

@Service()
export class SessaoStorage {
  private armazenamento = inject(ARMAZENAMENTO);

  salvar(sessao: Sessao): void {
    this.armazenamento.setItem(CHAVE_TOKEN, sessao.token);
    this.armazenamento.setItem(CHAVE_USUARIO, JSON.stringify(sessao.usuario));
  }

  ler(): Sessao | null {
    const token = this.armazenamento.getItem(CHAVE_TOKEN);
    const usuario = this.armazenamento.getItem(CHAVE_USUARIO);
    if (!token || !usuario) {
      return null;
    }
    try {
      return { token, usuario: JSON.parse(usuario) as Usuario };
    } catch {
      // texto corrompido: apaga para não falhar de novo
      this.limpar();
      return null;
    }
  }

  limpar(): void {
    this.armazenamento.removeItem(CHAVE_TOKEN);
    this.armazenamento.removeItem(CHAVE_USUARIO);
  }
}
