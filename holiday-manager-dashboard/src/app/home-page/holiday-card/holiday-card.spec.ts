import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HolidayCard } from './holiday-card';

describe('HolidayCard', () => {
  let component: HolidayCard;
  let fixture: ComponentFixture<HolidayCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [HolidayCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HolidayCard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
