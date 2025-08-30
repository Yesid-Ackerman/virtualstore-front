import { bootstrapApplication } from '@angular/platform-browser';  // bootstrap de Standalone Components
import { App } from './app/app';                                     // tu componente principal
import { provideHttpClient } from '@angular/common/http';          // PROVIDER de HttpClient


bootstrapApplication(App, {
  providers: [
    provideHttpClient()
  ]
}).catch(err => console.error(err));
