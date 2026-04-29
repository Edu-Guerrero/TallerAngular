import { Component, inject, Signal } from '@angular/core';
import { ContactCard } from '../contact-card/contact-card';
import { CommonModule } from '@angular/common';
import { ContactDetail } from "../contact-detail/contact-detail";
import { ContactsService } from '../../service/contacts.service';

export interface Contact {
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

  private readonly contactsSignal : ContactsService = inject(ContactsService);

  contactsList : Signal<Contact[]> = this.contactsSignal.getContacts();
  selectedContact : Signal<Contact | null> = this.contactsSignal.getSelectedContact();
  totalContacts : Signal<number> = this.contactsSignal.totalContacst;
  totalFavorites : Signal<number> = this.contactsSignal.totalFavorite;

  setSelectedContact(contact: Contact) : void {
    this.contactsSignal.selectContact(contact);
  }

  emptySelectedContact() : void {
    this.contactsSignal.clearSelectedContact();
  }

  addNewContact() : void {
    this.contactsSignal.addContact(
      {
      name: 'Nuevo Contacto',
      email: `nuevo${Date.now()}@email.com`,
      estado: 'Soltero',
      direccion: 'Calle 456, Ciudad 2',
      telefono: '2222-3333',
      edad: 45,
      favorito: false
    }
    )
  }

  toggleFavorite(updatedContact : Contact) : void {
    this.contactsSignal.updateContact(updatedContact);
  }

}
