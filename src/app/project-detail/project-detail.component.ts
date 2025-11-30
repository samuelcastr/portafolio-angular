import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-project-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './project-detail.component.html',
  styleUrls: ['./project-detail.component.scss']
})
export class ProjectDetailComponent {

  projectId: number = 0;

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.projectId = Number(this.route.snapshot.paramMap.get('id'));
  }

}
