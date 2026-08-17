import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { WorkArea } from '../../models/foundation.models';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {
  readonly workAreas: WorkArea[] = [
    { icon: '01', title: 'Education support', description: 'Learning resources, school essentials and support that help children stay connected to opportunity.' },
    { icon: '02', title: 'Food & basic needs', description: 'Thoughtful assistance with food, clothing and daily essentials for families facing difficult moments.' },
    { icon: '03', title: 'Medical support', description: 'Responsible help for verified medical needs, guided by documentation and careful evaluation.' },
    { icon: '04', title: 'Emergency help', description: 'Timely, practical support for people affected by urgent personal or community crises.' },
    { icon: '05', title: 'Child & women support', description: 'Initiatives designed around safety, dignity, education and long-term independence.' },
    { icon: '06', title: 'Community development', description: 'Local efforts that strengthen shared spaces, skills and sustainable community resilience.' },
  ];
}
