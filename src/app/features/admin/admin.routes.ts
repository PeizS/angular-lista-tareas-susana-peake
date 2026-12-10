import { Routes } from '@angular/router';

export const ADMIN_ROUTES: Routes = [
  {
    path: '',
    redirectTo: 'nova',
    pathMatch: 'full',
  },
  {
    path: 'nova',
    loadComponent: () =>
      import('./nova-tasca-page/nova-tasca-page.component').then(
        (m) => m.NovaTascaPageComponent
      ),
    data: { breadcrumb: 'Nova tasca' },
  },
];