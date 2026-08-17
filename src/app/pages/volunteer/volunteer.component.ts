import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ContactService } from '../../services/contact.service';

interface VolunteerForm {
  name: string;
  mobile: string;
  email: string;
  city: string;
  interest: string;
  availability: string;
  message: string;
}

@Component({
  selector: 'app-volunteer',
  imports: [FormsModule],
  templateUrl: './volunteer.component.html',
  styleUrl: './volunteer.component.css',
})
export class VolunteerComponent {
  submitted = false;
  form: VolunteerForm = {
    name: '', mobile: '', email: '', city: '', interest: 'Education support', availability: 'Weekends', message: '',
  };

  constructor(private readonly contactService: ContactService) {}

  submit(): void {
    this.submitted = true;
    this.contactService.openEmail('Volunteer interest', [
      `Name: ${this.form.name}`,
      `Mobile: ${this.form.mobile}`,
      `Email: ${this.form.email}`,
      `City: ${this.form.city}`,
      `Area of interest: ${this.form.interest}`,
      `Availability: ${this.form.availability}`,
      `Message: ${this.form.message}`,
    ]);
  }
}
