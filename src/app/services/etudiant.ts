import { Injectable, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Etudiant } from '../models/etudiant';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class EtudiantService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/etudiants`;

  private etudiantsSignal = signal<Etudiant[]>([]);

  readonly etudiants = this.etudiantsSignal.asReadonly();

  getAll(): Observable<Etudiant[]> {
    return this.http.get<Etudiant[]>(this.apiUrl).pipe(
      tap(data => this.etudiantsSignal.set(data))
    );
  }

  getById(id: number): Observable<Etudiant> {
    return this.http.get<Etudiant>(`${this.apiUrl}/${id}`);
  }

  create(etudiant: Etudiant): Observable<Etudiant> {
    return this.http.post<Etudiant>(this.apiUrl, etudiant).pipe(
      tap(newEtudiant => {
        this.etudiantsSignal.update(etudiants => [...etudiants, newEtudiant]);
      })
    );
  }

  update(id: number, etudiant: Etudiant): Observable<Etudiant> {
    return this.http.put<Etudiant>(`${this.apiUrl}/${id}`, etudiant).pipe(
      tap(updatedEtudiant => {
        this.etudiantsSignal.update(etudiants => 
          etudiants.map(e => e.id === id ? updatedEtudiant : e)
        );
      })
    );
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      tap(() => {
        this.etudiantsSignal.update(etudiants => etudiants.filter(e => e.id !== id));
      })
    );
  }
}
