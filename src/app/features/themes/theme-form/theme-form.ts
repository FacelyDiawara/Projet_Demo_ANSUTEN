import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { ThemeService } from '../../../services/theme';
import { EtudiantService } from '../../../services/etudiant';
import { EncadreurService } from '../../../services/encadreur';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { Theme } from '../../../models/theme';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-theme-form',
  imports: [ReactiveFormsModule, RouterLink, AsyncPipe],
  templateUrl: './theme-form.html',
  styleUrls: ['./theme-form.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ThemeFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private themeService = inject(ThemeService);
  private etudiantService = inject(EtudiantService);
  private encadreurService = inject(EncadreurService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  etudiants$ = this.etudiantService.getAll();
  encadreurs$ = this.encadreurService.getAll();

  isEditMode = false;
  themeId?: number;

  form = this.fb.group({
    titre: ['', Validators.required],
    description: ['', Validators.required],
    domaine: ['', Validators.required],
    statut: ['EN_ATTENTE', Validators.required],
    etudiantId: [null as number | null, Validators.required],
    encadreurId: [null as number | null, Validators.required]
  });

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.themeId = +id;
      this.themeService.getById(this.themeId).subscribe(theme => {
        if (theme) {
          this.form.patchValue({
            ...theme,
            etudiantId: theme.etudiantId ? +theme.etudiantId : null,
            encadreurId: theme.encadreurId ? +theme.encadreurId : null
          });
        }
      });
    }
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const val = this.form.value;
    const formValue = {
      ...val,
      etudiantId: +(val.etudiantId || 0),
      encadreurId: +(val.encadreurId || 0),
      // Ajout de la structure objet imbriquée qui est attendue par défaut par Spring Boot (@ManyToOne)
      etudiant: val.etudiantId ? { id: +(val.etudiantId) } : null,
      encadreur: val.encadreurId ? { id: +(val.encadreurId) } : null
    } as any;
    
    if (this.isEditMode && this.themeId) {
      this.themeService.update(this.themeId, formValue).subscribe({
        next: () => this.router.navigate(['/themes']),
        error: (err) => {
          console.error("Erreur lors de la modification du thème", err);
          alert("Erreur lors de la modification. Veuillez vérifier la console (F12) pour plus de détails. Assurez-vous que l'étudiant et l'encadreur existent.");
        }
      });
    } else {
      this.themeService.create(formValue).subscribe({
        next: () => this.router.navigate(['/themes']),
        error: (err) => {
          console.error("Erreur lors de la création du thème", err);
          alert("Erreur lors de la création. Veuillez vérifier la console (F12) pour plus de détails. Assurez-vous d'avoir bien sélectionné un étudiant et un encadreur valides.");
        }
      });
    }
  }
}
