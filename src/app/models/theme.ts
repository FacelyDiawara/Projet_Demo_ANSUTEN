import { Etudiant } from './etudiant';
import { Encadreur } from './encadreur';

export type StatutTheme = 'EN_ATTENTE' | 'VALIDE' | 'REJETE' | 'SOUTENU';

export interface Theme {
  id?: number;
  titre: string;
  description: string;
  domaine: string;
  statut: StatutTheme;
  etudiant?: Etudiant;
  encadreur?: Encadreur;
  etudiantId?: number;
  encadreurId?: number;
}
