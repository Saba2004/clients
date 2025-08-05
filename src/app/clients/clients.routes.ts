import { Routes } from '@angular/router';

export const clientsRoutes: Routes = [
    {
        path: '',
        loadComponent: () =>
          import('./pages/clients/clients.component').then(c => c.ClientsComponent),
    }
];
