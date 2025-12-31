import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditFund } from './edit-fund';

describe('EditFund', () => {
  let component: EditFund;
  let fixture: ComponentFixture<EditFund>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditFund]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditFund);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
