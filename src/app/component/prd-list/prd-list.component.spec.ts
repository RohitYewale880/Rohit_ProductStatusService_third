import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrdListComponent } from './prd-list.component';

describe('PrdListComponent', () => {
  let component: PrdListComponent;
  let fixture: ComponentFixture<PrdListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PrdListComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrdListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
