import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-contact-detail',
  standalone: true,
  imports: [],
  templateUrl: './contact-detail.html',
  styleUrl: './contact-detail.scss',
})
export class ContactDetail {
  @Input() contact: any;
  @Output() closeDetail: EventEmitter<void> = new EventEmitter();

  closeDetails() : void {
    this.closeDetail.emit();
  }
}
