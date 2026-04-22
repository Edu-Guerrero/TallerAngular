import { Component } from '@angular/core';
import { ContactCard } from '../contact-card/contact-card';
import { CommonModule } from '@angular/common';
import { ContactDetail } from "../contact-detail/contact-detail";

interface Contact {
  name: string;
  email: string;
  estado: string;
  direccion: string;
  telefono: string;
  edad: number;
  favorito: boolean;
}

@Component({
  selector: 'app-contact-list',
  imports: [ContactCard, CommonModule, ContactDetail],
  templateUrl: './contact-list.html',
  styleUrl: './contact-list.scss',
})
export class ContactList {
  contacts: Contact[] = [
    {
      name: 'Juan Pérez',
      email: 'juan.perez@email.com',
      estado: 'Casado',
      direccion: 'Calle 123, Ciudad',
      telefono: '1111-2222',
      edad: 30,
      favorito: true
    },
    {
      name: 'Ana Gutiérrez',
      email: 'ana.gutierrez@email.com',
      estado: 'Casado',
      direccion: 'Av. Principal 45, Ciudad',
      telefono: '2222-3333',
      edad: 25,
      favorito: false
    },
    {
      name: 'Carlos Mendoza',
      email: 'carlos.mendoza@email.com',
      estado: 'Soltero',
      direccion: 'Boulevard 16, Ciudad',
      telefono: '3333-4444',
      edad: 12,
      favorito: true
    },
    {
      name: 'María Torres',
      email: 'maria.torres@email.com',
      estado: 'Divorciado',
      direccion: 'Calle Falsa 456, Ciudad',
      telefono: '4444-5555',
      edad: 35,
      favorito: false
    },
    {
      name: 'Luis Ramírez',
      email: 'luis.ramirez@email.com',
      estado: 'Viudo',
      direccion: 'Camino Real 789, Ciudad',
      telefono: '5555-6666',
      edad: 70,
      favorito: false
    }
  ];
  selectedContact: Contact | null = null;

  setSelectedContact(contact: Contact) {
    this.selectedContact = contact;
  }

  emptySelectedContact() {
    this.selectedContact = null;
  }

}
