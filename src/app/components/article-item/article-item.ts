import { Component, input, output,  ChangeDetectionStrategy, } from '@angular/core';
import type { Article, ArticleQuantityChange } from '../../interfaces';
import { NgClass } from '@angular/common';

@Component({
  imports: [NgClass],
  selector: 'app-article-item',
  templateUrl: './article-item.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ArticleItem {
  article = input.required<Article>();
  articleQuantityChange = output<ArticleQuantityChange>();

  increment(): void {
    const current = this.article();
    this.articleQuantityChange.emit({
      article: current,
      quantity: current.quantityInCart + 1,
    });
  }

  decrement(): void {
    const current = this.article();
    if (current.quantityInCart === 0) {
      return;
    }
    this.articleQuantityChange.emit({
      article: current,
      quantity: current.quantityInCart - 1,
    });
  }
}