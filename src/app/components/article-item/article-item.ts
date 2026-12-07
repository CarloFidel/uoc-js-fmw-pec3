import { Component, signal } from '@angular/core';
import { Article } from '../../models/article';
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
    isOnSale: true,
    quantityInCart: 4,
  });

  counterSignal = signal(0);

  increment(): void {
    this.counterSignal.update((c) => c + 1);
  }

  decrement(): void {
    this.counterSignal.update((c) => c > 0 ? c - 1 : 0);
  }
}
