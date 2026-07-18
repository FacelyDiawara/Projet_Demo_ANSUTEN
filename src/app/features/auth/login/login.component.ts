import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../services/auth';
import { NgClass } from '@angular/common'; // We might use ngClass if needed, but per rule: "Do NOT use ngClass, use class bindings instead". So I'll stick to class bindings.

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  loginForm = this.fb.group({
    username: ['', [Validators.required]],
    password: ['', [Validators.required, Validators.minLength(4)]]
  });

  errorMessage = signal<string>('');
  isLoading = signal<boolean>(false);

  onSubmit(): void {
    if (this.loginForm.valid) {
      this.isLoading.set(true);
      this.errorMessage.set('');

      this.authService.login(this.loginForm.value).subscribe({
        next: () => {
          this.router.navigate(['/dashboard']);
        },
        error: (err) => {
          this.isLoading.set(false);
          if (err.status === 401 || err.status === 403) {
            this.errorMessage.set('Nom d\'utilisateur ou mot de passe incorrect.');
          } else {
            this.errorMessage.set('Une erreur est survenue lors de la connexion. Vérifiez si votre backend Spring Boot est démarré.');
          }
        }
      });
    } else {
      this.loginForm.markAllAsTouched();
    }
  }
}
