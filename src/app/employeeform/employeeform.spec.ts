import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmployeeformComponent } from './employeeform';

describe('Employeeform', () => {
  let component: EmployeeformComponent;
  let fixture: ComponentFixture<EmployeeformComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmployeeformComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmployeeformComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
