import { Component } from "@angular/core";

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
  `,
})
export class App {
  title = "homes";
}
