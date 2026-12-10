## Mapa de carpetes i decisions d'arquitectura (EAC4 - `ra4-navegacio`)

- `src/app/app.config.ts`: configura el router standalone (`provideRouter`), `withComponentInputBinding()`, l'estratègia de *preloading* `withPreloading(PreloadAllModules)` i `provideHttpClient()`.
- `src/app/app.routes.ts`: defineix el mapa de rutes principal amb càrrega *lazy* (`loadComponent` per a pàgines i `loadChildren` per a la secció d'administració), `data.breadcrumb` per al fil d'Ariadna, `authGuard` per protegir `/admin` i la ruta comodí `**`.
- `src/app/app.component.ts` / `.html` / `.scss`: actua com a *shell* amb la capçalera, la navegació principal, l'estat de sessió, el fil d'Ariadna reactiu (`NavigationEnd` + `signal`) i `<router-outlet />`.
- `src/app/pages/`: pàgines de nivell de ruta (`llista-page`, `detall-page`, `login-page`, `estadistiques-page`).
- `src/app/features/admin/`: àrea funcional d'administració carregada amb `loadChildren` (`admin.routes.ts` i `nova-tasca-page`).
- `src/app/components/`: components reutilitzables d'interfície (`formulari-cerca`, `categoria`, `filtro-tareas`, `lista-tareas`, `tarjeta-tarea`).
- `src/app/guards/`: guàrdies de ruta funcionals (`auth.guard.ts` amb `CanActivateFn` i `returnUrl`).
- `src/app/services/`: serveis de negoci i estat (`chores.service.ts`, `historial-cerques.service.ts`, `auth.service.ts`).
- `src/app/models/` i `src/app/adaptadors/`: models de domini/API i funcions d'adaptació.
- `src/app/validadors/`: validadors de formularis reactius.