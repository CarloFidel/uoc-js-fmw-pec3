import { Component } from '@angular/core';
import { ArticleItem } from './article-item/article-item';

@Component({
  imports: [ArticleItem],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {}
