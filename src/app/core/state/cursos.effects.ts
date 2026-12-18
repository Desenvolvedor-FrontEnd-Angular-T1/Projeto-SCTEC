// cursos.effects.ts - EFFECTS: onde moram os EFEITOS COLATERAIS (API, avisos, localStorage...).
// O reducer é PURO e não pode chamar API. O effect "escuta" as actions, faz o trabalho
// assíncrono e DESPACHA uma nova action com o resultado:
//   [Cursos] Carregar  ->  effect chama a API  ->  [Cursos] Carregar Sucesso  (ou Carregar Falha)
import { inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { catchError, exhaustMap, map, of, tap, withLatestFrom } from 'rxjs';
import { AvisoService } from '@core/services/aviso-service';
import { ARMAZENAMENTO } from '@core/auth/armazenamento';
import { CursoService } from '@core/services/curso-service';
import { mensagemDeErroHttp } from '@shared/utils/mensagem-de-erro-http';
import { CursosActions } from './cursos.actions';
import { cursosFeature } from './cursos.feature';
import { CHAVE_INSCRICOES } from './inscricoes-salvas';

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

// OBSERVER: observa as inscrições e grava no navegador
export const salvarInscricoes = createEffect(
  (actions$ = inject(Actions), store = inject(Store), armazenamento = inject(ARMAZENAMENTO)) =>
    actions$.pipe(
      ofType(CursosActions.inscrever, CursosActions.cancelarInscricao),
      withLatestFrom(store.select(cursosFeature.selectInscritos)),
      tap(([, ids]) => armazenamento.setItem(CHAVE_INSCRICOES, JSON.stringify(ids))),
    ),
  { functional: true, dispatch: false },
);
