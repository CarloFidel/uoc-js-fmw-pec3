import { Component, input, output } from '@angular/core';

export type AppView = 'home' | 'articles' | 'template' | 'reactive';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.html',
})
export class Navbar {
  currentView = input<AppView>('home');
  viewChange = output<AppView>();

  selectView(view: AppView): void {
    this.viewChange.emit(view);
  }
}
