import { Component, inject, OnInit, signal, computed } from '@angular/core';
import { EtudiantService } from '../../../services/etudiant';
import { Etudiant } from '../../../models/etudiant';
import { AsyncPipe } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-etudiant-list',
  standalone: true,
  imports: [AsyncPipe, RouterLink],
  templateUrl: './etudiant-list.html',
  styleUrls: ['./etudiant-list.scss']
})
export class EtudiantListComponent implements OnInit {
  etudiantService = inject(EtudiantService);
  
  // Use signal for the source observable to allow refreshing
  private refreshTrigger = signal(0);
  
  // We keep a signal for all students
  allEtudiants = signal<Etudiant[]>([]);
  searchTerm = signal('');

  // Computed signal to filter students based on search term
  filteredEtudiants = computed(() => {
    const term = this.searchTerm().toLowerCase();
    const students = this.allEtudiants();
    
    if (!term) return students;
    
    return students.filter(e => 
      e.matricule.toLowerCase().includes(term) ||
      e.nom.toLowerCase().includes(term) ||
      e.prenom.toLowerCase().includes(term) ||
      e.email.toLowerCase().includes(term) ||
      e.niveau.toLowerCase().includes(term)
    );
  });

  ngOnInit(): void {
    this.loadEtudiants();
  }

  loadEtudiants(): void {
    this.etudiantService.getAll().subscribe(data => {
      this.allEtudiants.set(data);
    });
  }

  onSearch(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.searchTerm.set(input.value);
  }

  delete(id: number | undefined): void {
    if (id && confirm('Voulez-vous vraiment supprimer cet étudiant ?')) {
      this.etudiantService.delete(id).subscribe(() => {
        this.loadEtudiants();
      });
    }
  }
}

