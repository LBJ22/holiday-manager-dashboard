import { Component } from '@angular/core';
import { Holiday } from '../interfaces/Holiday';

@Component({
  selector: 'app-home-page',
  standalone: false,
  templateUrl: './home-page.html',
  styleUrl: './home-page.css',
})

export class HomePage {
  constructor() { }

  holidaysList: Holiday[] = [];
}
