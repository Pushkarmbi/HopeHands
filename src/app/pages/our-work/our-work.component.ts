import { Component } from '@angular/core';
import { WorkArea } from '../../models/foundation.models';

@Component({
  selector: 'app-our-work',
  templateUrl: './our-work.component.html',
  styleUrl: './our-work.component.css',
})
export class OurWorkComponent {
  readonly workAreas: WorkArea[] = [
    { icon: 'ED', title: 'Education support', description: 'School essentials, books, learning resources and verified educational assistance that help children continue learning.' },
    { icon: 'FN', title: 'Food & basic needs', description: 'Food, clothing and daily essentials coordinated for people facing temporary or sustained hardship.' },
    { icon: 'MS', title: 'Medical support', description: 'Support for verified treatment-related needs, considered carefully against available information and resources.' },
    { icon: 'EH', title: 'Emergency help', description: 'Practical response for urgent situations, with attention to safety, verification and immediate priorities.' },
    { icon: 'CW', title: 'Child welfare', description: 'Child-centred initiatives that protect learning, wellbeing, dignity and opportunity.' },
    { icon: 'WS', title: 'Women support', description: 'Support shaped around safety, health, skills and pathways toward greater independence.' },
    { icon: 'CD', title: 'Community development', description: 'Local initiatives that strengthen shared resources, knowledge, resilience and sustainable progress.' },
  ];
}
