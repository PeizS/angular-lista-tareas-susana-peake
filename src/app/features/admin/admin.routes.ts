import { Routes } from '@angular/router';

export const ADMIN_ROUTES: Routes = [
  {
    path: 'nou',
    loadComponent: () =>
      import('./nova-tasca-page/nova-tasca-page.component').then(
        (m) => m.NovaTascaPageComponent
      ),
    data: { breadcrumb: 'Nova tasca' },
  },
  { path: '', redirectTo: 'nou', pathMatch: 'full' },
];