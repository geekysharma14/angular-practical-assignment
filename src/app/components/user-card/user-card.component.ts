import { Component, Input, Output, EventEmitter } from '@angular/core';
import { User } from 'src/app/user.model';

@Component({
  selector: 'app-user-card',
  templateUrl: './user-card.component.html',
  styleUrls: ['./user-card.component.css'],
})
export class UserCardComponent {
  /**
   * The user object to display.
   * This data is passed *in* from the parent component.
   */
  @Input() user!: User;

  /**
   * Event emitter that notifies the parent component
   * when the "View Details" button is clicked.
   * It emits the full 'user' object.
   */
  @Output() viewDetails = new EventEmitter<User>();

  /**
   * Called by the (click) event on the "View Details" button.
   * Emits the 'viewDetails' event with the current user's data.
   */
  onViewDetails(): void {
    this.viewDetails.emit(this.user);
  }
}
