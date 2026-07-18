import { Component, inject, OnInit, signal, computed } from '@angular/core';
import { EncadreurService } from '../../../services/encadreur';
import { ThemeService } from '../../../services/theme';
import { Encadreur } from '../../../models/encadreur';
import { Theme } from '../../../models/theme';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-encadreur-list',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './encadreur-list.html',
  styleUrls: ['./encadreur-list.scss']
})
export class EncadreurListComponent implements OnInit {
  encadreurService = inject(EncadreurService);
  themeService = inject(ThemeService);

  encadreurs = signal<Encadreur[]>([]);
  themes = signal<Theme[]>([]);

  encadreursAvecProjets = computed(() => {
    const listEncadreurs = this.encadreurs();
    const listThemes = this.themes();

    return listEncadreurs.map(encadreur => {
      // Count how many themes have this encadreur.id
      const count = listThemes.filter(t => t.encadreur?.id === encadreur.id || t.encadreurId === encadreur.id).length;
      return { ...encadreur, nombreProjets: count };
    });
  });

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.encadreurService.getAll().subscribe(data => this.encadreurs.set(data));
    this.themeService.getAll().subscribe(data => this.themes.set(data));
  }

  delete(id: number | undefined): void {
    if (id && confirm('Voulez-vous vraiment supprimer cet encadreur ?')) {
      this.encadreurService.delete(id).subscribe(() => {
        this.loadData();
      });
    }
  }
}

