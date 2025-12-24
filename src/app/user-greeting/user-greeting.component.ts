import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ExclamationPipe } from '../exclamation.pipe';

@Component({
  selector: 'app-user-greeting',
  standalone: true,
  imports: [CommonModule, FormsModule, ExclamationPipe],
  templateUrl: './user-greeting.component.html',
})
export class UserGreetingComponent {

  username: string = 'Иван';
  isLoggedIn: boolean = true;

  users: string[] = ['Иван', 'Мария', 'Андрей'];

  changeName() {
    this.username = 'Алексей';
  }

  addUser() {
    if(this.username.trim())
      this.users.push(this.username);
  }
}
