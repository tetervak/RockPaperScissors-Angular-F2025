import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GameInput } from './game-input';

describe('GameInput', () => {
  let component: GameInput;
  let fixture: ComponentFixture<GameInput>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GameInput]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GameInput);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
