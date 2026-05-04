import { Component } from '@angular/core';
import { Contactservice } from '../services/contact/contactservice';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  templateUrl: './contact.html',
  styleUrls: ['./contact.css'],
  imports: [FormsModule]
})
export class Contact {
   contact = { name: '', email: '', phone: '', message: '' };

  constructor(private contactService: Contactservice) {}

  sendMessage(): void {
    this.contactService.sendMessage(this.contact).subscribe({
      next: () => alert('Message sent successfully!'),
      error: () => alert('Failed to send message.')
    });
  }
}
