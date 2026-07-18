import { Routes } from '@angular/router';
import { MainLayoutComponent } from './layout/main-layout/main-layout';
import { DashboardComponent } from './features/dashboard/dashboard';
import { EtudiantListComponent } from './features/etudiants/etudiant-list/etudiant-list';
import { EtudiantFormComponent } from './features/etudiants/etudiant-form/etudiant-form';
import { EncadreurListComponent } from './features/encadreurs/encadreur-list/encadreur-list';
import { EncadreurFormComponent } from './features/encadreurs/encadreur-form/encadreur-form';
import { ThemeListComponent } from './features/themes/theme-list/theme-list';
import { ThemeFormComponent } from './features/themes/theme-form/theme-form';

export const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: DashboardComponent },
      { path: 'etudiants', component: EtudiantListComponent },
      { path: 'etudiants/nouveau', component: EtudiantFormComponent },
      { path: 'etudiants/editer/:id', component: EtudiantFormComponent },
      { path: 'encadreurs', component: EncadreurListComponent },
      { path: 'encadreurs/nouveau', component: EncadreurFormComponent },
      { path: 'encadreurs/editer/:id', component: EncadreurFormComponent },
      { path: 'themes', component: ThemeListComponent },
      { path: 'themes/nouveau', component: ThemeFormComponent },
      { path: 'themes/editer/:id', component: ThemeFormComponent }
    ]
  }
];
