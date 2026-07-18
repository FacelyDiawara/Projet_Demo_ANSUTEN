import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { ThemeService } from '../../../services/theme';
import { RouterLink } from '@angular/router';
import { Theme, StatutTheme } from '../../../models/theme';

@Component({
  selector: 'app-theme-list',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './theme-list.html',
  styleUrls: ['./theme-list.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(document:click)': 'onDocumentClick($event)' }
})
export class ThemeListComponent implements OnInit {
  private themeService = inject(ThemeService);

  themes = signal<Theme[]>([]);
  isLoading = signal(false);
  errorMessage = signal('');
  openDropdownId = signal<number | null>(null);

  readonly statuts: { value: StatutTheme; label: string; color: string }[] = [
    { value: 'EN_ATTENTE', label: 'En attente',  color: '#f59e0b' },
    { value: 'VALIDE',     label: 'Validé',       color: '#3b82f6' },
    { value: 'REJETE',     label: 'Rejeté',       color: '#ef4444' },
    { value: 'SOUTENU',    label: 'Soutenu',      color: '#10b981' },
  ];

  ngOnInit(): void {
    this.loadThemes();
  }

  loadThemes(): void {
    this.isLoading.set(true);
    this.themeService.getAll().subscribe({
      next: (data) => {
        this.themes.set(data);
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('Erreur chargement thèmes', err);
        this.isLoading.set(false);
      }
    });
  }

  delete(id: number | undefined): void {
    if (id && confirm('Voulez-vous vraiment supprimer ce thème ?')) {
      this.themeService.delete(id).subscribe({
        next: () => this.loadThemes(),
        error: (err) => console.error('Erreur suppression', err)
      });
    }
  }

  toggleDropdown(event: Event, themeId: number): void {
    event.stopPropagation();
    this.openDropdownId.update(id => id === themeId ? null : themeId);
  }

  onDocumentClick(_event: Event): void {
    this.openDropdownId.set(null);
  }

  selectStatut(event: Event, themeId: number | undefined, statut: StatutTheme): void {
    event.stopPropagation();
    this.openDropdownId.set(null);
    this.changeStatut(themeId, statut);
  }

  changeStatut(id: number | undefined, statut: StatutTheme): void {
    if (!id) return;
    this.themeService.updateStatut(id, statut).subscribe({
      next: (updated) => {
        this.themes.update(list =>
          list.map(t => t.id === id ? { ...t, statut: updated.statut } : t)
        );
      },
      error: (err) => {
        console.error('Erreur changement statut', err);
        this.loadThemes();
      }
    });
  }

  getBadgeClass(statut: string): string {
    switch (statut) {
      case 'EN_ATTENTE': return 'badge-warning';
      case 'VALIDE':     return 'badge-info';
      case 'SOUTENU':    return 'badge-success';
      case 'REJETE':     return 'badge-danger';
      default:           return 'badge-warning';
    }
  }

  getStatutLabel(statut: string): string {
    return this.statuts.find(s => s.value === statut)?.label ?? statut;
  }
}
