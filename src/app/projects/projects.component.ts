import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, RouterModule], // 👈 Agregamos CommonModule y RouterModule
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss'
})
export class ProjectsComponent {

  projects = [
    {
      id: 1,
      name: 'S Sistema de Gestión de Reservaciones de Viajes',
      description: 'Este proyecto es un sistema web robusto diseñado para la gestión de reservaciones de viajes para una empresa de turismo La aplicación utiliza PHP en el backend, MySQL para la persistencia de datos y TailwindCSS para un diseño moderno y responsivo.',
      repo: 'https://github.com/samuelcastr/agencia.git'
    },
    {
      id: 2,
      name: 'AgroMercado',
      description: 'Plataforma agrícola con compras, gráficos y panel agricultor.',
      repo: 'https://github.com/samuelcastr/agroshop.git'
    },
    {
      id: 3,
      name: 'gestion festival',
      description: 'App para gestión de festivales con typscript',
      repo: 'https://github.com/samuelcastr/Gestion_Festival.git'
    },
    {
      id: 4,
      name: 'API Agrícola',
      description: 'API backend desarrollada con Django y Django REST Framework para gestionar cultivos, cosechas, pérdidas agrícolas y generar reportes e indicadores.',
      repo: 'https://github.com/samuelcastr/agricola.git'
    }
  ];

}
