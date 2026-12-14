import { Component, HostListener, OnInit } from "@angular/core";

import { Home } from "./home/home";

@Component({
  selector: "app-root",
  imports: [Home],
  template: `
    <main>
      <section class="content">
        <app-home />
      </section>
    </main>
    <button type="button" class="music-toggle" (click)="toggleMusic($event)">
      {{ playing ? "♪ ON" : "♪ OFF" }}
    </button>
  `,
})
export class App implements OnInit {
  title = "homes";
  music = new Audio("/public/fnaf2.mp3");
  playing = false;
  muted = false;

  ngOnInit() {
    this.music.loop = true;
    this.music.volume = 0.5;
    this.music.preload = "auto";
    this.startMusic(); // works only if the browser allows autoplay
  }

  // Browsers block audio until the user interacts, so start on the first interaction.
  @HostListener("document:click")
  @HostListener("document:touchend")
  @HostListener("document:keydown")
  startMusic() {
    if (this.playing || this.muted) return;
    this.music
      .play()
      .then(() => (this.playing = true))
      .catch(() => {}); // blocked: will retry on next interaction
  }

  toggleMusic(event: Event) {
    event.stopPropagation();
    if (this.playing) {
      this.music.pause();
      this.playing = false;
      this.muted = true;
    } else {
      this.muted = false;
      this.startMusic();
    }
  }
}
