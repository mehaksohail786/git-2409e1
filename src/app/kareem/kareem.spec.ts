import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Kareem } from './kareem';

describe('Kareem', () => {
  let component: Kareem;
  let fixture: ComponentFixture<Kareem>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Kareem]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Kareem);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
