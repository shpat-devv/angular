import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-card',
  styleUrl: './card.css',
  template: `
    <article class="card" aria-label="Birthday card">
      <p class="eyebrow">HAPPY BIRTHDAY</p>
      <h1>{{card().for}}!</h1>
      <img [src]="card().imageUrl" alt="Birthday celebration for {{card().for}}" />
      <p class="message">{{card().message}} ✨</p>
    </article>
  `,
})
export class Card {
  card = input.required<{
    for: string;
    message: string;
    imageUrl: string;
  }>();
}
