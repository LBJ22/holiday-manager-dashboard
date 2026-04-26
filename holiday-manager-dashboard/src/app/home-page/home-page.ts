import { Component } from '@angular/core';
import { Holiday } from '../interfaces/Holiday';
import { HolidayCard } from './holiday-card/holiday-card';

@Component({
  selector: 'app-home-page',
  standalone: true,
  templateUrl: './home-page.html',
  styleUrl: './home-page.css',
  imports: [
    HolidayCard
  ]
})

export class HomePage {
  constructor() { }

  holidaysList: Holiday[] = [
    {
      title: "Malaga"
    },
    {
      title: "Cleethorpes"
    }
  ];
}
