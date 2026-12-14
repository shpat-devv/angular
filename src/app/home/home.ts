import { Component } from "@angular/core";

import {Card} from "../card/card";

// Pixel-art balloon: X = balloon colour, o = shine, | = string
const BALLOON = [
  "..XXX..",
  ".XXXXX.",
  "XoXXXXX",
  "XoXXXXX",
  "XXXXXXX",
  ".XXXXX.",
  "..XXX..",
  "...X...",
  "...|...",
  "....|..",
  "...|...",
  "..|....",
];

@Component({
  imports: [Card],
  selector: "app-home",
  styleUrl: "./home.css",
  template: `
    <section class="main">
      <div class="curtains">
        <button
          type="button" class="left-curtain"
          [hidden]="opened"
          (click)="open()"
          >Open</button>
        <button
          type="button" class="right-curtain"
          [hidden]="opened"
          (click)="open()"
        >Me</button>
        <app-card
        [card]="bdayCard"
        [hidden]="!opened"
      ></app-card>
      </div>

      @if (opened) {
        <div class="balloons">
          @for (b of balloons; track $index) {
            <svg
              class="balloon"
              viewBox="0 0 7 12"
              shape-rendering="crispEdges"
              [style.left.%]="b.left"
              [style.color]="b.color"
              [style.animation-delay.s]="b.delay"
              [style.animation-duration.s]="b.duration"
            >
              @for (p of pixels; track $index) {
                <rect [attr.x]="p.x" [attr.y]="p.y" width="1" height="1" [attr.fill]="p.fill" />
              }
            </svg>
          }
        </div>
      }
    </section>
  `,
})
export class Home {
  opened = false;
  yay = new Audio("/public/yay.mp3");

  colors = ["#e53935", "#fdd835", "#43a047", "#1e88e5", "#8e24aa", "#fb8c00", "#ec407a"];
  balloons = Array.from({ length: 20 }, () => ({
    left: Math.random() * 95,
    color: this.colors[Math.floor(Math.random() * this.colors.length)],
    delay: Math.random() * 3,
    duration: 4 + Math.random() * 3,
  }));

  pixels = BALLOON.flatMap((row, y) =>
    [...row].flatMap((c, x) =>
      c === "." ? [] : [{ x, y, fill: c === "o" ? "#fff" : c === "|" ? "#ddd" : "currentColor" }]
    )
  );

  bdayCard = {
    for: "Johana",
    message: "Hopefully you turn 100000 years old, Happy Birthday!",
    imageUrl: "/public/jeff-da-killa.jpg",
  };

  open() {
    this.opened = true;
    this.yay.play().catch(() => {});
  }
}
