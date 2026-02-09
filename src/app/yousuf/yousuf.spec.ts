import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Yousuf } from './yousuf';

describe('Yousuf', () => {
  let component: Yousuf;
  let fixture: ComponentFixture<Yousuf>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Yousuf]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Yousuf);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
