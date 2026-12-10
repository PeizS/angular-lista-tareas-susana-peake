# IocAngularListaTareasSusanaPeake

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 22.2.1.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.


# Nom de l'aplicació

## Autor/a

## Descripció

## Versions utilitzades

## Com crear i executar el projecte

## Estat de l'EAC1

## Enllaç del repositori

# Gestor de Tasques - RA2 Components (Angular)


## Comandes principals
- Executar en desenvolupament: `ng serve`
- Generar build de producció: `ng build`

## Branca de treball
- Branca actual: `ra2-components`

## Components creats
- `ListaTareas` (Component pare / vista principal)
- `FiltroTareas` (Component de formulari de cerca i filtratge)
- `TarjetaTarea` (Component visual per a cada element de la llista)

# Gestió de Tasques (Angular) - EAC3 (`ra3-serveis`)

Aplicació web desenvolupada amb Angular per gestionar i cercar tasques de manera reactiva contra una API REST local.

## Entorn i versions
- **Framework:** Angular (CLI / Core v21/22)
- **API simulada:** `json-server` al port `4301` (`tools/api/chores.json`)
- **Branca de desenvolupament:** `ra3-serveis`

## Comandes principals
- `npm install`: instal·la les dependències del projecte.
- `npm run api`: arrenca el servidor mock `json-server` a `http://localhost:4301` (recurs `/tareas`).
- `npm start` (o `ng serve`): arrenca l'aplicació en desenvolupament a `http://localhost:4200`.
- `npm test` (o `ng test --watch=false`): executa els tests unitaris amb Vitest.
- `npm run build`: genera la compilació de producció a `dist/`.

## Arquitectura implementada
- **Models i Adaptador (`src/app/models/`, `src/app/adaptadors/`):** Separació entre `TascaApiResponse` (contracte API) i `ElementTasca` (model intern normalitzat mitjançant `adaptarTascaApi` i `adaptarTasquesApi`).
- **Serveis (`src/app/services/`):**
  - `Chores`: gestió reactiva amb `signal`, `Subject` + `switchMap`, peticions `GET` i `POST` a `/tareas`, control d'estats (`inicial`, `carregant`, `exit`, `error`) i mètode `reintentar()`.
  - `HistorialCerquesService`: persistència de les darreres 8 cerques a `localStorage` amb `signal` i protecció `try/catch`.
- **Formularis i Validació (`src/app/components/formulari-cerca/`, `src/app/validadors/`):** Formulari reactiu (`FormGroup`) amb validació síncrona (`Validators.minLength(3)`) i validador asíncron (`termeAmbResultatsValidator` amb `timer(400)` i `switchMap`).

# EAC4
#
# Documentació de login
-L'autenticació és simulada, admet qualsevol nom de 3 o més caràcters i utilitza la contrasenya fixa ioc2026