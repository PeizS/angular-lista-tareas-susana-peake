import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-nova-tasca-page',
  imports: [RouterLink],
  templateUrl: './nova-tasca-page.component.html',
  styleUrl: './nova-tasca-page.component.scss',
})
export class NovaTascaPageComponent {
  private readonly router = inject(Router);
  readonly auth = inject(AuthService);

  vesAlLlistat(): void {
    this.router.navigate(['/tasques']);
  }
}