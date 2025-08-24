import { AfterViewInit, Component, ElementRef, QueryList, ViewChildren } from '@angular/core';

enum COLORS {
  red = 'rgb(255, 0, 0)',
  yellow = 'rgb(255, 255, 0)',
  blue = 'rgb(68, 68, 255)',
  green = 'rgb(0, 128, 0)'
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  @ViewChildren('square') squares!: QueryList<ElementRef>;
  squaresLength = new Array(100);
  gameLoop: any;

  userPoints = 0;
  computerPoints = 0;
  showModal = false;

  startGame(miliseconds: any) {
    if (!miliseconds) {
      return;
    }

    let i = 0;

    const shuffled = this.squares
      .toArray()
      .sort(() => Math.random() - 0.5);

    this.gameLoop = setInterval(() => {
      const prevElemColor = getComputedStyle(shuffled[i].nativeElement)['backgroundColor'];
      if (prevElemColor !== COLORS.green && prevElemColor === COLORS.yellow) {
        shuffled[i].nativeElement.style.backgroundColor = COLORS.red;
        this.computerPoints++;
      }

      i++;

      shuffled[i].nativeElement.style.backgroundColor = COLORS.yellow;

      if (this.computerPoints >= 10) {
        this.gameOver();
      }
    }, miliseconds)
  }

  onClicked(event: MouseEvent | any) {
    const color = getComputedStyle(event.target)['backgroundColor'];

    if (color === COLORS.yellow) {
      event.target.style.backgroundColor = 'green';
      this.userPoints++;

      if (this.userPoints >= 10) {
        this.gameOver();
      }
    }
  }

  resetGame() {
    this.computerPoints = 0; this.userPoints = 0;
    this.squares.forEach(el => el.nativeElement.style.backgroundColor = COLORS.blue);
    this.showModal = false;
  }

  gameOver() {
    clearInterval(this.gameLoop);
    this.showModal = true;
  }
}
