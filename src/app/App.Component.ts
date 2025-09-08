import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,   // 👈 MUY IMPORTANTE si estás usando Angular con standalone
  templateUrl: './App.Component.html',
  styleUrls: ['./App.Component.css'],
  imports: [RouterOutlet]
})
export class AppComponent {
  title = 'mi-angular-app';
}
