import { Component, signal } from '@angular/core';
import { ArticleItem } from '../article-item/article-item';
import type { Article, ArticleQuantityChange } from '../../interfaces';

@Component({
  selector: 'app-article-list',
  imports: [ArticleItem],
  template: `
  <section
  class="mx-auto grid w-full max-w-6xl grid-cols-1 justify-items-center gap-6 sm:grid-cols-2 lg:grid-cols-3"
>
  @for (article of articles(); track article.id) {
    <app-article-item
     [article]="article" 
     (articleQuantityChange)="onQuantityChange($event)"
     />
  }
</section>`
})
export class ArticleList {
  articles = signal<Article[]>([
    {
      id: 1,
      name: 'Article 1',
      imageUrl: '/assets/camara-canon.png',
      price: 100,
      isOnSale: true,
      quantityInCart: 1,
    },
    {
      id: 2,
      name: 'Article 2',
      imageUrl: '/assets/bicyle.png',
      price: 200,
      isOnSale: false,
      quantityInCart: 2,
    },
    {
      id: 3,
      name: 'Article 3',
      imageUrl: '/assets/consola-nintendo.png',
      price: 300,
      isOnSale: true,
      quantityInCart: 3,
    },
  ]);

  onQuantityChange(change: ArticleQuantityChange): void {
    const targetId = change.article.id;
    this.articles.update((list) =>
      list.map((item) =>
        item.id === targetId
          ? { ...item, quantityInCart: change.quantity }
          : item,
      ),
    );
  }
}