import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {

  nombre = 'Samuel Castro';
  perfil = 'Desarrollador Full Stack';
  biografia = `
  Soy una desarrolladora frontend apasionada por crear aplicaciones modernas, 
  interactivas y escalables utilizando Angular y las mejores prácticas de desarrollo web. 
  Me motiva transformar ideas en experiencias digitales atractivas y funcionales, 
  con especial atención al detalle, la optimización y la accesibilidad.
  `;

  habilidades = [
  'Angular - Desarrollo de aplicaciones SPA con arquitectura modular',
  'TypeScript - Tipado fuerte y programación orientada a objetos',
  'CSS - Diseño responsivo, animaciones y estilos modernos',
  'HTML - Maquetación semántica y accesible',
  'Git/GitHub - Control de versiones y colaboración en equipo',
  'Consumo de APIs REST - Integración de servicios externos',
  'Testing básico - Pruebas unitarias y de componentes en Angular',
  'JavaScript - Programación dinámica para aplicaciones web interactivas',
  'Python - Desarrollo backend, scripting y automatización',
  'C++ - Programación de alto rendimiento y estructuras de datos avanzadas',
  'Java - Desarrollo de aplicaciones multiplataforma y orientadas a objetos',
  'Django - Framework backend para aplicaciones web seguras y escalables',
  'Django REST Framework - Creación de APIs robustas y mantenibles',
  'Tailwind CSS - Estilización rápida y moderna con utilidades',
  'Bootstrap - Framework de diseño responsivo y componentes reutilizables'
  ];

}
