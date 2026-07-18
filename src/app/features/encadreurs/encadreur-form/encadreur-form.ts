import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { EncadreurService } from '../../../services/encadreur';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { Encadreur } from '../../../models/encadreur';

@Component({
  selector: 'app-encadreur-form',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './encadreur-form.html',
  styleUrls: ['./encadreur-form.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class EncadreurFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private encadreurService = inject(EncadreurService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  isEditMode = false;
  encadreurId?: number;
  errorMessage = signal<string>('');

  form = this.fb.group({
    nom: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    specialite: ['', Validators.required],
    disponibilite: [0, [Validators.required, Validators.min(0)]]
  });

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.encadreurId = +id;
      this.encadreurService.getById(this.encadreurId).subscribe(encadreur => {
        if (encadreur) {
          this.form.patchValue(encadreur);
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
    const formValue = this.form.value as Encadreur;
    
    if (this.isEditMode && this.encadreurId) {
      this.encadreurService.update(this.encadreurId, formValue).subscribe({
        next: () => this.router.navigate(['/encadreurs']),
        error: (err) => {
          this.errorMessage.set("Une erreur est survenue. Cet email existe peut-être déjà.");
          console.error(err);
        }
      });
    } else {
      this.encadreurService.create(formValue).subscribe({
        next: () => this.router.navigate(['/encadreurs']),
        error: (err) => {
          this.errorMessage.set("Une erreur est survenue. Cet email existe peut-être déjà.");
          console.error(err);
        }
      });
    }
  }
}
