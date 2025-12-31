import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PropRegisterPage } from './prop-register.page';

describe('PropRegisterPage', () => {
  let component: PropRegisterPage;
  let fixture: ComponentFixture<PropRegisterPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PropRegisterPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PropRegisterPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
