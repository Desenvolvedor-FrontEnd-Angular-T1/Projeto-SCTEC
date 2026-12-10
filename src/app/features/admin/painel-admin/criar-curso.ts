// criar-curso.ts - REGRA que monta um curso novo, separada da tela.
// TODO S9.5 (EXTRAIR PARA TESTAR):
//   a) devolva o curso com o id recebido, os dados do formulário e a imagem
//      https://picsum.photos/seed/ID/800/450
//   b) em painel-admin.ts, use criarCurso(this.form.getRawValue(), Date.now())
import { Curso } from '@shared/models/curso';

export type DadosDoCurso = Omit<Curso, 'id' | 'imagem'>;

export function criarCurso(dados: DadosDoCurso, id: number): Curso {
 return { ...dados, id, imagem: `https://picsum.photos/seed/${id}/800/450` };
}
