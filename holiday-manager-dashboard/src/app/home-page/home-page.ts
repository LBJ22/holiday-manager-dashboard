import { Component, OnInit } from '@angular/core';
import { Holiday } from '../interfaces/Holiday';
import { HolidayCard } from './holiday-card/holiday-card';
import { HolidayService } from '../services/holiday-service';

@Component({
  selector: 'app-home-page',
  standalone: true,
  templateUrl: './home-page.html',
  styleUrl: './home-page.css',
  imports: [
    HolidayCard
  ]
})

export class HomePage implements OnInit {
  constructor(private holidayService: HolidayService) { }

  holidaysList: Holiday[] = [];

  ngOnInit(): void {
    this.holidayService.getHolidays().subscribe(holidays => {
      this.holidaysList = holidays;
    });
  }
}
