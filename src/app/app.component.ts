import { Component } from '@angular/core';
import { RegisterComponent } from './register/register.component'; // Add this import

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RegisterComponent], // Replace RouterOutlet with RegisterComponent
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'angular_mat';
}
