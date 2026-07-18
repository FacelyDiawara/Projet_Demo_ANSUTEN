import { Injectable, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Theme, StatutTheme } from '../models/theme';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/themes`;

  private themesSignal = signal<Theme[]>([]);

  readonly themes = this.themesSignal.asReadonly();

  getAll(): Observable<Theme[]> {
    return this.http.get<Theme[]>(this.apiUrl).pipe(
      tap(data => this.themesSignal.set(data))
    );
  }

  getById(id: number): Observable<Theme> {
    return this.http.get<Theme>(`${this.apiUrl}/${id}`);
  }

  create(theme: Theme): Observable<Theme> {
    return this.http.post<Theme>(this.apiUrl, theme).pipe(
      tap(newTheme => {
        this.themesSignal.update(themes => [...themes, newTheme]);
      })
    );
  }

  update(id: number, theme: Theme): Observable<Theme> {
    return this.http.put<Theme>(`${this.apiUrl}/${id}`, theme).pipe(
      tap(updatedTheme => {
        this.themesSignal.update(themes => 
          themes.map(t => t.id === id ? updatedTheme : t)
        );
      })
    );
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      tap(() => {
        this.themesSignal.update(themes => themes.filter(t => t.id !== id));
      })
    );
  }

  updateStatut(id: number, statut: StatutTheme): Observable<Theme> {
    return this.http.patch<Theme>(`${this.apiUrl}/${id}/statut`, { statut }).pipe(
      tap(updatedTheme => {
        this.themesSignal.update(themes => 
          themes.map(t => t.id === id ? updatedTheme : t)
        );
      })
    );
  }
}
