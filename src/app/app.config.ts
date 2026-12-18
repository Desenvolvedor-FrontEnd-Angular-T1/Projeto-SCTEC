// app.config.ts - CONFIGURAÇÃO GLOBAL da aplicação.
// Semana 7 · Aula 1: Store do NgRx (estado global), effects e Redux DevTools.
// Semana 7 · Aula 2: interceptor HTTP de autenticação.
// Semana 7 · Aula 3: preloading e environment.
import {
  ApplicationConfig,
  ErrorHandler,
  LOCALE_ID,
  inject,
  provideBrowserGlobalErrorListeners,
  provideEnvironmentInitializer,
} from '@angular/core';
import { registerLocaleData } from '@angular/common';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import localePt from '@angular/common/locales/pt';
import { PreloadAllModules, provideRouter, withPreloading } from '@angular/router';
import { provideEffects } from '@ngrx/effects';
import { Store, provideState, provideStore } from '@ngrx/store';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import { provideNgxMask } from 'ngx-mask';
import { TratadorGlobalDeErros } from '@core/errors/tratador-global-de-erros';
import { ARMAZENAMENTO } from '@core/auth/armazenamento';
import { authInterceptor } from '@core/auth/auth-interceptor';
import * as cursosEffects from '@core/state/cursos.effects';
import { CursosActions } from '@core/state/cursos.actions';
import { cursosFeature } from '@core/state/cursos.feature';
import { lerInscricoesSalvas } from '@core/state/inscricoes-salvas';
import { environment } from '@env/environment';
import { routes } from './app.routes';

registerLocaleData(localePt);

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    { provide: ErrorHandler, useClass: TratadorGlobalDeErros },
    provideRouter(routes, withPreloading(PreloadAllModules)),
    // Aula 2: todo pedido HTTP passa pelo authInterceptor (coloca o token)
    provideHttpClient(withInterceptors([authInterceptor])),
    { provide: LOCALE_ID, useValue: 'pt-BR' },
    provideNgxMask(),

    // NgRx: a Store (o "cofre" central), a fatia "cursos" e os effects
    provideStore(),
    provideState(cursosFeature),
    provideEffects(cursosEffects),
    // Semana 10: ao abrir o app, devolve para a Store as inscrições salvas
    provideEnvironmentInitializer(() => {
      const cursoIds = lerInscricoesSalvas(inject(ARMAZENAMENTO));
      inject(Store).dispatch(CursosActions.restaurarInscricoes({ cursoIds }));
    }),
    // Redux DevTools (extensão do Chrome): histórico de actions e "viagem no tempo"
    provideStoreDevtools({ maxAge: 25, logOnly: environment.production }),
  ],
};
