import { computed, effect, Injectable, Signal, signal, WritableSignal } from '@angular/core';
import { Contact } from '../pages/contact-list/contact-list';

@Injectable({
  providedIn: 'root',
})
export class ContactsService {
  private readonly contactsList: WritableSignal<Contact[]> = signal<Contact[]>([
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
  ]);
  private readonly _selectedContact : WritableSignal<Contact | null> = signal<Contact | null>(null);

  readonly contacts: Signal<Contact[]> = this.contactsList.asReadonly();
  readonly selectedContact: Signal<Contact | null> = this._selectedContact.asReadonly();

  readonly totalContacst: Signal<number> = computed(() => this.contacts().length);
  readonly totalFavorite: Signal<number> =  computed(() => this.contacts().filter(
    (contact) => contact.favorito === true
  ).length);

  getContacts(): Signal<Contact[]> {
    return this.contacts;
  }

  addContact(newContact : Contact): void {
    this.contactsList.update((list)=>[...list, newContact]);
  }

  updateContact(updatedContact : Contact): void {
    this.contactsList.update((list)=>
      list.map(contact =>
        contact.email === updatedContact.email ? updatedContact : contact
      )
    );
  }

  selectContact(contact : Contact): void {
    this._selectedContact.set(contact)
  }

  clearSelectedContact(): void{
    this._selectedContact.set(null);
  }

  getSelectedContact(): Signal<Contact | null> {
    return this.selectedContact;
  }

  constructor() {
    effect(() => {
      console.log('Se modificó la lista de contactos:', this.contacts());
      console.table(this.contacts());
    })
  }

}
