import { Component, signal } from '@angular/core';
import { Article } from '../models/article';
import { NgClass } from '@angular/common';

@Component({
  imports: [NgClass],
  selector: 'app-article-item',
  templateUrl: './article-item.html',
})
export class ArticleItem {
  article = signal<Article>({
    id: 1,
    name: 'Camara Canon EOS R5',
    imageUrl: '/assets/camara-canon.png',
    price: 100,
    isOnSale: false,
    quantityInCart: 4,
  });

  increment(): void {
    this.article.update((a) => ({ ...a, quantityInCart: a.quantityInCart + 1 }));
  }

  decrement(): void {
    this.article.update((a) => ({
      ...a,
      quantityInCart: a.quantityInCart > 0 ? a.quantityInCart - 1 : 0,
    }));
  }
}
