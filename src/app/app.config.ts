// app.config.ts - CONFIGURAÇÃO GLOBAL da aplicação.
// Semana 7 · Aula 1: Store do NgRx (estado global), effects e Redux DevTools.
// Semana 7 · Aula 2: interceptor HTTP de autenticação.
// Semana 7 · Aula 3: preloading e environment.
import {
  ApplicationConfig,
  ErrorHandler,
  LOCALE_ID,
  provideBrowserGlobalErrorListeners,
  provideEnvironmentInitializer,
  inject,
} from '@angular/core';
import { registerLocaleData } from '@angular/common';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import localePt from '@angular/common/locales/pt';
import { PreloadAllModules, provideRouter, withPreloading } from '@angular/router';
import { provideEffects } from '@ngrx/effects';
import { provideState, provideStore, Store } from '@ngrx/store';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import { provideNgxMask } from 'ngx-mask';
import { TratadorGlobalDeErros } from '@core/errors/tratador-global-de-erros';
import { authInterceptor } from '@core/auth/auth-interceptor';
import * as cursosEffects from '@core/state/cursos.effects';
import { cursosFeature } from '@core/state/cursos.feature';
import { environment } from '@env/environment';
import { routes } from './app.routes';
import { lerInscricoesSalvas } from '@core/state/inscricoes-salvas';
import { ARMAZENAMENTO } from '@core/auth/armazenamento';
import { CursosActions } from '@core/state/cursos.actions';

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
    provideEnvironmentInitializer(() => {
      const cursoIds = lerInscricoesSalvas(inject(ARMAZENAMENTO));
      inject(Store).dispatch(CursosActions.restaurarInscricoes({ cursoIds }));
    }),
    provideStoreDevtools({ maxAge: 25, logOnly: environment.production }),
  ],
};
