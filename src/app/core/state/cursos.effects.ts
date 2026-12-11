// cursos.effects.ts - EFFECTS: onde moram os EFEITOS COLATERAIS (API, avisos, localStorage...).
// O reducer é PURO e não pode chamar API. O effect "escuta" as actions, faz o trabalho
// assíncrono e DESPACHA uma nova action com o resultado:
//   [Cursos] Carregar  ->  effect chama a API  ->  [Cursos] Carregar Sucesso  (ou Carregar Falha)
import { inject } from '@angular/core';
import { AvisoService } from '@core/services/aviso-service';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, exhaustMap, map, of, tap } from 'rxjs';
import { CursoService } from '@core/services/curso-service';
import { DURACAO_AVISO_MS } from '@shared/constantes/duracao-aviso';
import { CursosActions } from './cursos.actions';
import { mensagemDeErroHttp } from '@shared/utils/mensagem-de-erro-http';

// Effect que DESPACHA outra action (o caso mais comum)
export const carregarCursos = createEffect(
  (actions$ = inject(Actions), cursoService = inject(CursoService)) =>
    actions$.pipe(
      ofType(CursosActions.carregar), // 1) só reage a [Cursos] Carregar
      exhaustMap(() =>
        // 2) chama a API (exhaustMap ignora novos pedidos enquanto o atual não termina)
        cursoService.listar().pipe(
          map((cursos) => CursosActions.carregarSucesso({ cursos })), // 3a) deu certo
          catchError((falha: { status?: number }) => {
            // 3b) deu errado
            const padrao = 'Não foi possível carregar os cursos.';
            const erro = mensagemDeErroHttp(falha.status, padrao);
            return of(CursosActions.carregarFalha({ erro }));
          }),
        ),
      ),
    ),
  { functional: true },
);

// Effect que NÃO despacha nada (dispatch: false): só mostra um aviso na tela
export const avisarInscricao = createEffect(
  (actions$ = inject(Actions), aviso = inject(AvisoService)) =>
    actions$.pipe(
      ofType(CursosActions.inscrever),
      tap(() => aviso.informar('Inscrição realizada! Veja em "Inscrições".')),
    ),
  { functional: true, dispatch: false },
);
