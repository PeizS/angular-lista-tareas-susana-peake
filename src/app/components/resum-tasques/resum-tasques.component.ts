import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { ElementTasca } from '../../models/element.model';

@Component({
  imports: [DecimalPipe],
  selector: 'app-resum-tasques',
  styleUrl: './resum-tasques.component.scss',
  templateUrl: './resum-tasques.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ResumTasques {
  @Input({ required: true }) tasques: ElementTasca[] = [];

  get totalHores(): number {
    return this.tasques.reduce((suma, t) => suma + t.horesEstimades, 0);
  }

  get completades(): number {
    return this.tasques.filter((t) => t.estat === 'Completada').length;
  }
}