import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import {provideHttpClient, withInterceptors} from '@angular/common/http';
import { jwtInterceptor } from './app/interceptors/jwt.interceptor';
import { provideRouter } from '@angular/router';
import { routes } from './app/app.routes';

bootstrapApplication(App,{
  providers:[
    provideRouter(routes), // This is mandatory or else login form / any other will not load in Angular
    provideHttpClient(
      withInterceptors([jwtInterceptor])
    )
  ]
});

