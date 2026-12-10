import { Component, OnInit, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Chores,CriterisCerca } from '../../services/chores.service';
import { ElementTasca } from '../../models/element.model';
import { FormulariCercaComponent } from '../../components/formulari-cerca/formulari-cerca.component';
import { ActivatedRoute,Router } from '@angular/router';

@Component({
  imports: [DatePipe, FormulariCercaComponent],
  selector: 'app-llista-page',
  styleUrl: './llista-page.component.scss',
  templateUrl: './llista-page.component.html',
})
export class LlistaPageComponent implements OnInit {
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  readonly choresService = inject(Chores);

  /** Criteris inicials llegits de la URL (?terme=&categoria=) */
readonly criterisInicials: CriterisCerca = {
  terme: this.route.snapshot.queryParamMap.get('terme') ?? '',
  categoria: this.route.snapshot.queryParamMap.get('categoria') ?? '',
};

  tascaSeleccionada: ElementTasca | null = null;

  ngOnInit(): void {
    this.choresService.cercar(this.criterisInicials);
  }

  onCerca(criteris: CriterisCerca): void {
    this.choresService.cercar(criteris);
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {
        terme: criteris.terme || null,
        categoria: criteris.categoria || null,
      },
      queryParamsHandling: 'merge',
    });
  }

  reintentar(): void {
    this.choresService.reintentar();
  }

  seleccionarTasca(tasca: ElementTasca): void {
    this.tascaSeleccionada = tasca;
  }




veureDetall(tasca: ElementTasca): void {
  this.router.navigate(['/tasques', tasca.id], {
    queryParams: { tab: 'descripcio' },
  });
}
}
