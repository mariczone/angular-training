import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PropSearchPage } from './prop-search.page';

describe('PropSearchPage', () => {
  let component: PropSearchPage;
  let fixture: ComponentFixture<PropSearchPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PropSearchPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PropSearchPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
