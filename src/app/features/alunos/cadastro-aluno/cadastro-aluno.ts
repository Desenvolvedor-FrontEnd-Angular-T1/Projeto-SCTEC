// cadastro-aluno.ts - FORMULÁRIO REATIVO (Semana 5).
// Semana 6 · Aula 3: campos do Angular Material (mat-form-field), máscaras do ngx-mask e
// aviso de sucesso com MatSnackBar (um SERVICE do Material, pedido com inject()).

import { Component, inject, signal } from '@angular/core';
import { DURACAO_AVISO_MS } from '@shared/constantes/duracao-aviso';
import { MatSnackBar } from '@angular/material/snack-bar';
import { NonNullableFormBuilder, Validators } from '@angular/forms';
import { CepService } from '@core/services/cep-service';
import { Aluno, ehCepCompleto, Endereco, SharedModule, somenteNumeros } from '@shared';

@Component({
  selector: 'app-cadastro-aluno',
  imports: [SharedModule],
  templateUrl: './cadastro-aluno.html',
  styleUrl: './cadastro-aluno.scss',
})
export class CadastroAluno {
  private fb = inject(NonNullableFormBuilder);
  private cepService = inject(CepService);
  private snackBar = inject(MatSnackBar);

  readonly cursos = ['Angular', 'React', 'Java', 'Python', 'Banco de Dados'];

  // As validações NÃO mudaram: o ngx-mask entrega ao form só os NÚMEROS (sem "(", ")" e "-").
  form = this.fb.group({
    nome: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    telefone: ['', [Validators.required, Validators.pattern(/^\d{10,11}$/)]],
    curso: ['', Validators.required],
    cep: ['', [Validators.required, Validators.pattern(/^\d{8}$/)]],
  });

  alunoSalvo = signal<Aluno | null>(null);
  endereco = signal<Endereco | null>(null);
  carregando = signal(false);
  erroCep = signal('');

  // TODO S9.6 (NOME DE FUNÇÃO = VERBO + O QUÊ), com F2:
  //   enviar -> salvarCadastro        limpar -> limparFormulario
  //   em contato.ts: enviar -> enviarMensagem
  //   em painel-admin.ts: adicionar -> adicionarCurso
  //   Depois confira os (ngSubmit) e (click) nos arquivos .html.
  salvarCadastro(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.snackBar.open('Confira os campos destacados em vermelho.', 'OK', { duration: DURACAO_AVISO_MS.CURTO });
      return;
    }
    const dados = this.form.getRawValue();
    this.alunoSalvo.set({ ...dados, cadastradoEm: new Date() });
    this.snackBar.open(`Aluno ${dados.nome} cadastrado com sucesso!`, 'Fechar', { duration: DURACAO_AVISO_MS.LONGO });
  }

  limparFormulario(): void {
    this.form.reset();
    this.alunoSalvo.set(null);
    this.endereco.set(null);
    this.erroCep.set('');
  }

  // TODO S9.4 (UMA FUNÇÃO, UM TRABALHO): buscarCep faz 5 coisas. Divida em:
  //   limparResultadoDoCep()        -> apaga endereço e erro
  //   consultarCep(cep)             -> liga o "carregando" e chama o service
  //   mostrarResposta(resposta)     -> endereço OU "CEP não encontrado."
  //   mostrarFalhaDoCep(mensagem)   -> desliga o "carregando" e mostra o erro
  // Use somenteNumeros() e ehCepCompleto() do TODO S9.3.
  // Os 4 testes do cadastro estão VERDES agora e precisam continuar verdes.
   buscarCep(): void {
    const cep = somenteNumeros(this.form.controls.cep.value);
    this.limparResultadoDoCep();

    if (!ehCepCompleto(cep)) {
      this.erroCep.set('Digite um CEP com 8 números.');
      return;
    }
    this.consultarCep(cep);
  }

  private limparResultadoDoCep(): void {
    this.endereco.set(null);
    this.erroCep.set('');
  }

  private consultarCep(cep: string): void {
    this.carregando.set(true);
    this.cepService.buscar(cep).subscribe({
      next: (resposta) => this.mostrarResposta(resposta),
      error: () => this.mostrarFalhaDoCep('Não foi possível consultar o CEP. Verifique a internet.'),
    });
  }

  private mostrarResposta(resposta: Endereco): void {
    if (resposta.erro) {
      this.mostrarFalhaDoCep('CEP não encontrado.');
      return;
    }
    this.carregando.set(false);
    this.endereco.set(resposta);
  }

  private mostrarFalhaDoCep(mensagem: string): void {
    this.carregando.set(false);
    this.erroCep.set(mensagem);
  }
}
