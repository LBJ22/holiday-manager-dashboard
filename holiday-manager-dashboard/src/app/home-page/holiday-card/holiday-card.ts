import { Component, Input } from '@angular/core';
import { Holiday } from '../../interfaces/Holiday';

@Component({
  selector: 'app-holiday-card',
  standalone: true,
  templateUrl: './holiday-card.html',
  styleUrl: './holiday-card.css',
})
export class HolidayCard {
  @Input() holiday!: Holiday;
}
