import { Component } from '@angular/core';
import {GameData} from "../game-data";
import {GameService} from "../game-service";
import {GameResult} from "../game-result";
import {RouterLink} from "@angular/router";

@Component({
  selector: 'app-game-output',
  imports: [
    RouterLink
  ],
  templateUrl: './game-output.html',
  styleUrl: './game-output.css'
})
export class GameOutput {
  gameData: GameData

  constructor(private gameService: GameService) {
    this.gameData = gameService.gameData;
  }

  replay(): void {
    this.gameService.reset()
  }

  protected readonly GameResult = GameResult;
}
