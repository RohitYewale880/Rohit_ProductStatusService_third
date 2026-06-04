import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrdDashComponent } from './prd-dash.component';

describe('PrdDashComponent', () => {
  let component: PrdDashComponent;
  let fixture: ComponentFixture<PrdDashComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PrdDashComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrdDashComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
