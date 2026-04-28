import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html', // Corrigé ici (était app.html)
  styleUrls: ['./app.component.css'],
  standalone: false // Ajouté pour dire à Angular que ce n'est pas un composant autonome
})
export class AppComponent {
  title = 'gestion-ms-app';
}
