import { Injectable, computed, inject } from '@angular/core';
import { DashboardStats } from '../models/dashboard-stats';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { EtudiantService } from './etudiant';
import { EncadreurService } from './encadreur';
import { ThemeService } from './theme';

@Injectable({
  providedIn: 'root',
})
export class DashboardService {
  private etudiantService = inject(EtudiantService);
  private encadreurService = inject(EncadreurService);
  private themeService = inject(ThemeService);

  // Use computed to automatically recalculate stats when any of the source signals change
  readonly stats = computed<DashboardStats>(() => {
    const etudiants = this.etudiantService.etudiants();
    const encadreurs = this.encadreurService.encadreurs();
    const themes = this.themeService.themes();

    return {
      etudiantsCount: etudiants.length,
      encadreursCount: encadreurs.length,
      themesSoumis: themes.length,
      themesValides: themes.filter(t => t.statut === 'VALIDE' || t.statut === 'SOUTENU').length,
      themesEnAttente: themes.filter(t => t.statut === 'EN_ATTENTE').length,
    };
  });

  getStats(): Observable<DashboardStats> {
    return of(this.stats()).pipe(delay(300));
  }
}
