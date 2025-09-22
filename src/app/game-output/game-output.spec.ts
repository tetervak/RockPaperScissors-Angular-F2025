import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GameOutput } from './game-output';

describe('GameOutput', () => {
  let component: GameOutput;
  let fixture: ComponentFixture<GameOutput>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GameOutput]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GameOutput);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
