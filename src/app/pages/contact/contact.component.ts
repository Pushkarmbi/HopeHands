import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FOUNDATION_CONFIG } from '../../config/foundation.config';
import { ContactService } from '../../services/contact.service';

interface ContactForm {
  name: string;
  email: string;
  mobile: string;
  subject: string;
  message: string;
}

@Component({
  selector: 'app-contact',
  imports: [FormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css',
})
export class ContactComponent {
  readonly foundation = FOUNDATION_CONFIG;
  submitted = false;
  form: ContactForm = { name: '', email: '', mobile: '', subject: '', message: '' };

  constructor(private readonly contactService: ContactService) {}

  submit(): void {
    this.submitted = true;
    this.contactService.openEmail(this.form.subject || 'Website enquiry', [
      `Name: ${this.form.name}`,
      `Email: ${this.form.email}`,
      `Mobile: ${this.form.mobile}`,
      '',
      this.form.message,
    ]);
  }
}
