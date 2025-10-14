import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { provideRouter,withHashLocation,withViewTransitions } from '@angular/router';

import { routes } from './app.routes';
import { provideClientHydration } from '@angular/platform-browser';
import { HttpClient, provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideToastr } from 'ngx-toastr';
import { headerInterceptor } from './core/interceptors/header.interceptor';
import { errorsInterceptor } from './core/interceptors/errors.interceptor';
import { NgxSpinnerModule } from 'ngx-spinner';
import { loadingInterceptor } from './core/interceptors/loading.interceptor';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { TranslateLoader, TranslateModule } from '@ngx-translate/core';

// Create Function To Load Files from assets/i18n/

 export function HttpLoaderFactory(http: HttpClient) {
   return new TranslateHttpLoader(http, 'assets/i18n/', '.json');
 }


export const appConfig: ApplicationConfig = {
  
  //withHashLocation(),
  // providers: [provideRouter(routes,withViewTransitions()), provideClientHydration(), provideHttpClient(withFetch())]
    providers: [
      provideRouter(routes,withViewTransitions()), 
      provideClientHydration(), 
      provideHttpClient(withFetch(),withInterceptors([headerInterceptor,errorsInterceptor,loadingInterceptor])),
      provideAnimations(),
      provideToastr(), // Toastr providers
      importProvidersFrom(NgxSpinnerModule,
        TranslateModule.forRoot({
          defaultLanguage: 'en',
          loader:{
            provide: TranslateLoader,
            useFactory: HttpLoaderFactory,
            deps: [HttpClient]
          }
        })
      )
    ]

};
