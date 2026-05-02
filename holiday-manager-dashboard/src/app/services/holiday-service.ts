import { Injectable } from '@angular/core';
import { Holiday } from '../interfaces/Holiday';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class HolidayService {
  constructor(private http: HttpClient) { }

  getHolidays() {
    return this.http.get<Holiday[]>("http://localhost:5020/holidays");
  }
}
