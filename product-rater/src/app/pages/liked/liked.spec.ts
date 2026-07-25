import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LikedComponent } from './liked';

describe('Liked', () => {
  let component: LikedComponent;
  let fixture: ComponentFixture<LikedComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LikedComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LikedComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
