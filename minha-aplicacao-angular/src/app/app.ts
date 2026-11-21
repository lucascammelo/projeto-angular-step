import { Component } from '@angular/core';
//adicione o RouterOutlet no imports
import { RouterOutlet } from '@angular/router';
import { Header } from './aula4/components/header/header';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}
