import { Component } from "@angular/core";

import {Card} from "../card/card";

@Component({
  imports: [Card],
  selector: "app-home",
  styleUrl: "./home.css",
  template: `
    <section class="main">
      <div class="curtains">
        <button
          type="button" class="left-curtain"
          [hidden]="leftCurtainOpened"
          (click)="leftCurtainOpened = true && rightCurtainOpened = true"
          >Open</button>
        <button
          type="button" class="right-curtain"
          [hidden]="rightCurtainOpened"
          (click)="rightCurtainOpened = true && leftCurtainOpened = true"
        >Me</button>
        <app-card
        [card]="bdayCard"
        [hidden]="!leftCurtainOpened || !rightCurtainOpened"
      ></app-card>
      </div>
    </section>
  `,
})
export class Home {
  leftCurtainOpened = false;
  rightCurtainOpened = false;
  bdayCard = {
    for: "Johana",
    message: "Hopefully you turn 100000 years old, Happy Birthday!",
    imageUrl: "/public/jeff-da-killa.jpg",
  };
}
