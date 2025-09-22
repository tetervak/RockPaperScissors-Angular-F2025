import { Component } from '@angular/core';
import {GameService} from "../game-service";
import {Choice} from "../choice";
import {RouterLink} from "@angular/router";
import {FormsModule} from "@angular/forms";

@Component({
  selector: 'app-game-input',
  imports: [
    FormsModule,
    RouterLink
  ],
  templateUrl: './game-input.html',
  styleUrl: './game-input.css'
})
export class GameInput {

  userChoice: Choice;

  constructor(private gameService: GameService) {
    this.userChoice = gameService.gameData.userChoice
  }

  protected readonly Choice = Choice;

  play(): void {
    console.log("play() is called")
    console.log("this.userChoice = " + this.userChoice)
    this.gameService.play(this.userChoice);
  }
}
