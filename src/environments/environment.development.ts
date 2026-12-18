// environment.development.ts - configurações de DESENVOLVIMENTO (ng serve).
// Mesmo formato do environment.ts: só os VALORES mudam.
export const environment = {
  production: false,
  nome: 'desenvolvimento',
  apiAuth: 'https://dummyjson.com/auth',
  apiCursos: 'api/cursos.json',
  apiCursosParceiro: 'api/cursos-parceiro.json',
  apiOficinas: 'api/oficinas.json',
};
