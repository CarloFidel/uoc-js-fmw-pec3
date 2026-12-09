import { Component, signal } from '@angular/core';
import { ArticleList } from './components/article-list/article-list';
import { ArticleNewReactive } from './components/article-new-reactive/article-new-reactive';
import { ArticleNewTemplate } from './pages/article-new-template/article-new-template';
import {
  AppView,
  Navbar,
} from './components/shared/navbar/navbar';

@Component({
  imports: [Navbar, ArticleList, ArticleNewTemplate, ArticleNewReactive],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {
  view = signal<AppView>('home');

  onViewChange(view: AppView): void {
    this.view.set(view);
  }
}
