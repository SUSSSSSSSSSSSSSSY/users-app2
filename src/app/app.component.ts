import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UserGreetingComponent } from './user-greeting/user-greeting.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [UserGreetingComponent],
  template: `<app-user-greeting />`,
})
export class AppComponent {
  title = 'users-app';
}
