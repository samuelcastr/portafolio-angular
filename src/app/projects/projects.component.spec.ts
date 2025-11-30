import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';    // Para *ngFor
import { RouterModule } from '@angular/router';    // Para routerLink

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, RouterModule],  // ← IMPORTANTE
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.scss']
})
export class ProjectsComponent {

  projects = [
    { id: 1, name: 'Sistema de Ventas', description: 'App CRUD con Angular' },
    { id: 2, name: 'AgroTech', description: 'Plataforma agrícola' },
    { id: 3, name: 'Mi Portafolio', description: 'SPA con rutas y detalles' }
  ];

}
