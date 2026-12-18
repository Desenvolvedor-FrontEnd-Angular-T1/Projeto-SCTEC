// painel-admin.ts - ÁREA RESTRITA (rota /admin), só para o perfil 'admin'.
// Criada com: ng g c features/admin/painel-admin
// Protegida por perfilGuard('admin') no app.routes.ts. O admin cadastra cursos NA STORE (Aula 1):
// o curso novo aparece na hora em /cursos, sem nenhuma ligação direta entre as páginas.
import { Component, OnInit, computed, inject } from '@angular/core';
import { NonNullableFormBuilder, Validators } from '@angular/forms';
import { AvisoService } from '@core/services/aviso-service';
import { AuthService } from '@core/auth/auth-service';
import { CursosFacade } from '@core/state/cursos-facade';
import { NivelCurso, SharedModule } from '@shared';
import { criarCurso } from './criar-curso';
import { relatorioPorArea } from './relatorio-por-area';

@Component({
  selector: 'app-painel-admin',
  imports: [SharedModule],
  templateUrl: './painel-admin.html',
  styleUrl: './painel-admin.scss',
})
export class PainelAdmin implements OnInit {
  private facade = inject(CursosFacade);
  private fb = inject(NonNullableFormBuilder);
  private aviso = inject(AvisoService);
  protected readonly auth = inject(AuthService);

  protected readonly cursos = this.facade.cursos;
  protected readonly totalInscritos = this.facade.totalInscritos;

  protected readonly relatorio = computed(() => relatorioPorArea(this.cursos()));

  readonly areas = ['Front-End', 'Back-End', 'Dados', 'Design', 'Mobile'];
  readonly niveis: NivelCurso[] = ['Iniciante', 'Intermediário', 'Avançado'];

  form = this.fb.group({
    nome: ['', [Validators.required, Validators.minLength(5)]],
    area: ['Front-End', Validators.required],
    nivel: ['Iniciante' as NivelCurso, Validators.required],
    cargaHoraria: [40, [Validators.required, Validators.min(1)]],
    descricao: ['', Validators.required],
  });

  ngOnInit(): void {
    this.facade.carregarSeVazio();
  }

  adicionarCurso(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    // id provisório: num back-end real, quem gera é o banco de dados
    const curso = criarCurso(this.form.getRawValue(), Date.now());
    this.facade.adicionar(curso);
    this.aviso.informar(`Curso "${curso.nome}" adicionado ao catálogo.`);
    this.form.reset();
  }
}
