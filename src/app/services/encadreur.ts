import { Injectable, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Encadreur } from '../models/encadreur';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class EncadreurService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/encadreurs`;

  private encadreursSignal = signal<Encadreur[]>([]);

  readonly encadreurs = this.encadreursSignal.asReadonly();

  getAll(): Observable<Encadreur[]> {
    return this.http.get<Encadreur[]>(this.apiUrl).pipe(
      tap(data => this.encadreursSignal.set(data))
    );
  }

  getById(id: number): Observable<Encadreur> {
    return this.http.get<Encadreur>(`${this.apiUrl}/${id}`);
  }

  create(encadreur: Encadreur): Observable<Encadreur> {
    return this.http.post<Encadreur>(this.apiUrl, encadreur).pipe(
      tap(newEncadreur => {
        this.encadreursSignal.update(encadreurs => [...encadreurs, newEncadreur]);
      })
    );
  }

  update(id: number, encadreur: Encadreur): Observable<Encadreur> {
    return this.http.put<Encadreur>(`${this.apiUrl}/${id}`, encadreur).pipe(
      tap(updatedEncadreur => {
        this.encadreursSignal.update(encadreurs => 
          encadreurs.map(e => e.id === id ? updatedEncadreur : e)
        );
      })
    );
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      tap(() => {
        this.encadreursSignal.update(encadreurs => encadreurs.filter(e => e.id !== id));
      })
    );
  }
}
