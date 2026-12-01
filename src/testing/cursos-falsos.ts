// cursos-falsos.ts - DADOS DE TESTE (fixtures). Pequenos, fáceis de ler e sempre iguais.
// Teste bom não depende de internet nem de dados que mudam.
import { Curso } from '../app/shared/models/curso';

export const ANGULAR: Curso = {
  id: 1,
  nome: 'Desenvolvimento Front-End com Angular',
  area: 'Front-End',
  nivel: 'Intermediário',
  cargaHoraria: 120,
  imagem: 'https://picsum.photos/seed/sctec-angular/800/450',
  descricao: 'Componentes, rotas e formulários.',
};

export const DADOS: Curso = {
  id: 2,
  nome: 'Python para Análise de Dados',
  area: 'Dados',
  nivel: 'Iniciante',
  cargaHoraria: 80,
  imagem: 'https://picsum.photos/seed/sctec-python/800/450',
  descricao: 'Pandas e visualização.',
};

export const CURSOS_FALSOS: Curso[] = [ANGULAR, DADOS];
