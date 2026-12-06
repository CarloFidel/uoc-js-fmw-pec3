import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ArticleItem } from './article-item/article-item';
       
@Component({
  imports: [ArticleItem, RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('ecommerce');
}
