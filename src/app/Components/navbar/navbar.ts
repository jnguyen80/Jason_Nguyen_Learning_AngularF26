import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatBadgeModule } from '@angular/material/badge';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { GuardSettings } from '../../services/guard-settings';
import { LoadingService } from '../../services/loading';
import { SavedService } from '../../services/saved';
import { PreferencesService } from '../../services/preferences';

@Component({
  imports: [
    RouterLink,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatBadgeModule,
    MatProgressBarModule,
  ],
  selector: 'app-navbar',
  styleUrl: './navbar.css',
  templateUrl: './navbar.html',
})
export class Navbar {
  protected guardSettings = inject(GuardSettings);
  protected loading = inject(LoadingService);
  protected saved = inject(SavedService);
  protected prefs = inject(PreferencesService);
}
