import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import { provideHttpClient, withFetch } from '@angular/common/http';

bootstrapApplication(App, {
  providers: [provideHttpClient(withFetch())] // This replaces HttpClientModule in standalone apps
}).catch(err => console.error(err));