import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ListaGiochi } from './pages/lista-giochi/lista-giochi';

@Component({
  imports: [RouterOutlet, ListaGiochi],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('frontend');
}