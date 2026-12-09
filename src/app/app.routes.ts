import { Routes } from '@angular/router';
//import { authGuard } from './guards/auth.guard';


export const routes: Routes = [
    { path: '', redirectTo: 'tasques', pathMatch: 'full' },
    {
        path: 'tasques',
        loadComponent: () =>
          import('./pages/llista-page/llista-page.component').then((m) => m.LlistaPageComponent),
        data: { breadcrumb: 'Llistat de tasques' },
      },
      {
        path: 'tasques/:id',
        loadComponent: () =>
          import('./pages/detall-page/detall-page.component').then((m) => m.DetallPageComponent),
        data: { breadcrumb: 'Detall' },
      },
      
      {
        path: 'login',
        loadComponent: () =>
          import('./pages/login-page/login-page.component').then((m) => m.LoginPageComponent),
        data: { breadcrumb: 'Inici de sessió' },
      },
      {
        path: 'ajustos',
        loadComponent: () =>
          import('./pages/ajustos-page/ajustos-page.component').then(
            (m) => m.AjustosPageComponent
          ),
        data: { breadcrumb: 'Ajustos' },
      },
      // {
  //   path: 'admin',
  //   canActivate: [authGuard],
  //   loadChildren: () => import('./features/admin/admin.routes').then((m) => m.ADMIN_ROUTES),
  //   data: { breadcrumb: 'Administració' },
  // },
  { path: '**', redirectTo: 'tasques' },
];
