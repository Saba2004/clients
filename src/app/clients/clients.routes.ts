import { Routes } from '@angular/router';
import {ClientsComponent} from './pages/clients/clients.component';

export const clientsRoutes: Routes = [
    {
        path: '',
        loadComponent: () =>
          import('./pages/clients/clients.component').then(c => c.ClientsComponent),
    }
];
