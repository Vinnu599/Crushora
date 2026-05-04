import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Contactservice {
  constructor(private http: HttpClient) {}

  sendMessage(contact: any) {
    return this.http.post('http://localhost:3000/send-message', contact);
  }
}
