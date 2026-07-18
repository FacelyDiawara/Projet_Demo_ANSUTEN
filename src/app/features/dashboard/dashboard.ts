import { ChangeDetectionStrategy, Component, inject, computed } from '@angular/core';
import { DashboardService } from '../../services/dashboard';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  imports: [DecimalPipe],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DashboardComponent {
  private dashboardService = inject(DashboardService);

  readonly stats = this.dashboardService.stats;

  /** Pourcentage thèmes validés / total soumis */
  readonly pctValides = computed(() => {
    const s = this.stats();
    return s.themesSoumis > 0
      ? Math.round((s.themesValides / s.themesSoumis) * 100)
      : 0;
  });

  /** Pourcentage en attente */
  readonly pctEnAttente = computed(() => {
    const s = this.stats();
    return s.themesSoumis > 0
      ? Math.round((s.themesEnAttente / s.themesSoumis) * 100)
      : 0;
  });

  /** Pourcentage rejetés */
  readonly pctRejetes = computed(() => {
    const s = this.stats();
    const rejetes = s.themesSoumis - s.themesValides - s.themesEnAttente;
    return s.themesSoumis > 0
      ? Math.round((rejetes / s.themesSoumis) * 100)
      : 0;
  });

  /**
   * Génère le dasharray/dashoffset pour un arc SVG sur un cercle r=54
   * circonférence = 2 * π * 54 ≈ 339.29
   */
  readonly circumference = 2 * Math.PI * 54;

  arcOffset(pct: number): number {
    return this.circumference - (pct / 100) * this.circumference;
  }

  getRotation(offsetPct: number = 0): string {
    const angle = -90 + (offsetPct / 100) * 360;
    return `rotate(${angle} 60 60)`;
  }
}
