// auth-service.ts - AUTENTICAÇÃO (Semana 7 · Aula 2). Mora em core/: existe UMA sessão para o app inteiro.
// Estado global SIMPLES com signals (a outra solução de estado da semana, ao lado do NgRx).
//
// Fluxo do login (API pública DummyJSON):
//   1) POST /auth/login  { username, password }  -> devolve o accessToken (JWT)
//   2) GET  /auth/me     (o INTERCEPTOR coloca  Authorization: Bearer <token>)  -> devolve o usuário e o perfil
//   3) guarda token + usuário no localStorage (para sobreviver ao F5)
import { HttpClient } from '@angular/common/http';
import { Service, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, map, switchMap, tap } from 'rxjs';
import { Credenciais, RespostaLogin, Usuario } from '@shared/models/usuario';
import { environment } from '@env/environment';
import { ARMAZENAMENTO } from './armazenamento';

// Aula 3: o endereço da API vem do ENVIRONMENT (muda entre desenvolvimento e produção)
export const API_AUTH = environment.apiAuth;
const CHAVE_TOKEN = 'sctec.token';
const CHAVE_USUARIO = 'sctec.usuario';

// Formato (resumido) que o GET /auth/me devolve
interface UsuarioApi {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  image: string;
  role: string; // 'admin' | 'moderator' | 'user'
}

@Service()
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);
  private armazenamento = inject(ARMAZENAMENTO);

  // ESTADO (privado, só o service altera)
  private readonly _token = signal<string | null>(null);
  private readonly _usuario = signal<Usuario | null>(null);

  // LEITURA (pública): signals somente leitura e valores DERIVADOS com computed()
  readonly token = this._token.asReadonly();
  readonly usuario = this._usuario.asReadonly();
  readonly estaLogado = computed(() => this._usuario() !== null);
  readonly ehAdmin = computed(() => this._usuario()?.perfil === 'admin');

  constructor() {
    this.restaurarSessao();
  }

  login(credenciais: Credenciais): Observable<Usuario> {
    return this.http
      .post<RespostaLogin>(`${API_AUTH}/login`, { ...credenciais, expiresInMins: 60 })
      .pipe(
        tap((resposta) => this._token.set(resposta.accessToken)), // 1) guarda o token
        switchMap(() => this.http.get<UsuarioApi>(`${API_AUTH}/me`)), // 2) pede o usuário (com o token)
        map(paraUsuario), // converte para o NOSSO formato (sem senha)
        tap({
          next: (usuario) => {
            this._usuario.set(usuario);
            this.salvarSessao(); // 3) persiste
          },
          error: () => this.limparSessao(), // deu erro no meio do caminho: não deixa token "órfão"
        }),
      );
  }

  logout(): void {
    this.limparSessao();
    this.router.navigateByUrl('/login');
  }

  private salvarSessao(): void {
    this.armazenamento.setItem(CHAVE_TOKEN, this._token() ?? '');
    this.armazenamento.setItem(CHAVE_USUARIO, JSON.stringify(this._usuario()));
  }

  private limparSessao(): void {
    this._token.set(null);
    this._usuario.set(null);
    this.armazenamento.removeItem(CHAVE_TOKEN);
    this.armazenamento.removeItem(CHAVE_USUARIO);
  }

  // Ao abrir o app (ou F5): recupera a sessão, se o token ainda for válido
  private restaurarSessao(): void {
    const token = this.armazenamento.getItem(CHAVE_TOKEN);
    const usuario = this.armazenamento.getItem(CHAVE_USUARIO);
    if (token && usuario && !tokenExpirado(token)) {
      this.restaurarUsuario(token, usuario);
    } else {
      this.limparSessao();
    }
  }

  private restaurarUsuario(token: string, usuarioSalvo: string): void {
    try {
      this._usuario.set(JSON.parse(usuarioSalvo) as Usuario);
      this._token.set(token);
    } catch {
      // texto corrompido (edição manual, gravação interrompida): começa deslogado
      this.limparSessao();
    }
  }
}

function paraUsuario(api: UsuarioApi): Usuario {
  return {
    id: api.id,
    nome: `${api.firstName} ${api.lastName}`,
    email: api.email,
    foto: api.image,
    perfil: api.role === 'admin' ? 'admin' : 'aluno',
  };
}

// O JWT tem 3 partes separadas por ponto: HEADER.PAYLOAD.ASSINATURA
// O PAYLOAD é só Base64 (qualquer um lê!). Nele vem "exp": a data de expiração em segundos.
export function tokenExpirado(token: string, agora: number = Date.now()): boolean {
  try {
    const payloadBase64 = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    const payload = JSON.parse(atob(payloadBase64)) as { exp?: number };
    return !payload.exp || payload.exp * 1000 < agora;
  } catch {
    return true; // token malformado = expirado
  }
}
