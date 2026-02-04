import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Employeecard } from './employeecard';

describe('Employeecard', () => {
  let component: Employeecard;
  let fixture: ComponentFixture<Employeecard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Employeecard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Employeecard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
