import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ScrollingModule } from '@angular/cdk/scrolling';

import { ElementTasca } from '../../models/element.model';

@Component({
  imports: [ScrollingModule, DatePipe],
  selector: 'app-llista-tasques',
  styleUrl: './llista-tasques.component.scss',
  templateUrl: './llista-tasques.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LlistaTasquesComponent {
  @Input({ required: true }) tasques: ElementTasca[] = [];
  @Output() selecciona = new EventEmitter<ElementTasca>();

  /** Altura fija de cada fila, necesaria para el scroll virtual */
  readonly alcadaFila = 96;

  trackById(_index: number, tasca: ElementTasca): string {
    return tasca.id;
  }
}