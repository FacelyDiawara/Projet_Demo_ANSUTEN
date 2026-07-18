import { Component, inject, OnInit, signal } from '@angular/core';
import { EtudiantService } from '../../../services/etudiant';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { Etudiant } from '../../../models/etudiant';

@Component({
  selector: 'app-etudiant-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './etudiant-form.html',
  styleUrls: ['./etudiant-form.scss']
})
export class EtudiantFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private etudiantService = inject(EtudiantService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  isEditMode = false;
  etudiantId?: number;
  errorMessage = signal<string>('');

  form = this.fb.group({
    matricule: ['', Validators.required],
    nom: ['', Validators.required],
    prenom: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    niveau: ['L3', Validators.required]
  });

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.etudiantId = +id;
      this.etudiantService.getById(this.etudiantId).subscribe(etudiant => {
        if (etudiant) {
          this.form.patchValue(etudiant);
        }
      });
    }
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.errorMessage.set('');
    const formValue = this.form.value as Etudiant;
    
    if (this.isEditMode && this.etudiantId) {
      this.etudiantService.update(this.etudiantId, formValue).subscribe({
        next: () => this.router.navigate(['/etudiants']),
        error: (err) => {
          this.errorMessage.set("Une erreur est survenue. Ce matricule ou cet email existe peut-être déjà.");
          console.error(err);
        }
      });
    } else {
      this.etudiantService.create(formValue).subscribe({
        next: () => this.router.navigate(['/etudiants']),
        error: (err) => {
          this.errorMessage.set("Une erreur est survenue. Ce matricule ou cet email existe peut-être déjà.");
          console.error(err);
        }
      });
    }
  }
}
