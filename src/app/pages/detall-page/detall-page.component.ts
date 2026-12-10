import { Component, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { catchError, map, of, startWith, switchMap } from 'rxjs';

import { ElementTasca } from '../../models/element.model';
import { Chores } from '../../services/chores.service';

type Pestanya = 'descripcio' | 'seguiment';

interface EstatDetall {
  carregant: boolean;
  tasca?: ElementTasca;
  error?: string;
}

@Component({
  selector: 'app-detall-page',
  imports: [RouterLink, DatePipe],
  templateUrl: './detall-page.component.html',
  styleUrl: './detall-page.component.scss',
})
export class DetallPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly choresService = inject(Chores);

  /** Pestanya activa, llegida de ?tab= (per defecte, descripció) */
  readonly pestanya = toSignal(
    this.route.queryParamMap.pipe(
      map((params): Pestanya => (params.get('tab') === 'seguiment' ? 'seguiment' : 'descripcio'))
    ),
    { initialValue: 'descripcio' as Pestanya }
  );

  /** Tasca carregada a partir de :id; cada canvi de paràmetre torna a consultar l'API */
  readonly estat = toSignal(
    this.route.paramMap.pipe(
      map((params) => params.get('id') ?? ''),
      switchMap((id) =>
        this.choresService.obtenirPerId(id).pipe(
          map((tasca): EstatDetall => ({ carregant: false, tasca })),
          catchError(() =>
            of<EstatDetall>({
              carregant: false,
              error: "No s'ha trobat cap tasca amb aquest identificador.",
            })
          ),
          startWith<EstatDetall>({ carregant: true })
        )
      )
    ),
    { initialValue: { carregant: true } as EstatDetall }
  );

  /** Navegació programàtica: canvia la pestanya sense perdre l'id */
  canviaPestanya(tab: Pestanya): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { tab },
      queryParamsHandling: 'merge',
    });
  }

  tornaAlLlistat(): void {
    this.router.navigate(['/tasques']);
  }
}