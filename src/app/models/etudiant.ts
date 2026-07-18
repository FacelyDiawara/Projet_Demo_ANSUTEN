export interface Etudiant {
  id?: number;
  matricule: string;
  nom: string;
  prenom: string;
  email: string;
  niveau: string; // L3 par défaut
}
