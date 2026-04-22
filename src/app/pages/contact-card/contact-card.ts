import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { EmailMaskingPipePipe } from '../../pipes/email-masking-pipe-pipe';

@Component({
  selector: 'app-contact-card',
  imports: [CommonModule, EmailMaskingPipePipe],
  templateUrl: './contact-card.html',
  styleUrl: './contact-card.scss',
})
export class ContactCard {
  @Input() contact: any;
  @Output() iclick: EventEmitter<boolean> = new EventEmitter();
  @Output() viewDetail: EventEmitter<any> = new EventEmitter();

  toggleFavorite() {
    this.contact.favorito = !this.contact.favorito
  }

  viewDetails() {
    this.viewDetail.emit(this.contact);
  }

}
