import { Component, signal } from '@angular/core';
import { Article } from '../../models/article';

@Component({
  imports: [],
  templateUrl: './articles-list.html',
})
export class ArticlesList {
  articles = signal<Article[]>([
    {
      name: 'Article 1',
      imageUrl: '/assets/images/bicycle.jpg',
      price: 100,
      isOnSale: true,
      quantityInCart: 0,
    },
    {
      name: 'Article 2',
      imageUrl: '/assets/images/camara-kodak.jpg',
      price: 200,
      isOnSale: false,
      quantityInCart: 0,
    },

    {
      name: 'Article 3',
      imageUrl: '/assets/images/game-boy.jpg',
      price: 300,
      isOnSale: true,
      quantityInCart: 0,
    },
  ]);

  addArticleToList(article: Article) {

    const newArticle: Article = {
      name: article.name,
      imageUrl: article.imageUrl,
      price: article.price,
      isOnSale: article.isOnSale,
      quantityInCart: article.quantityInCart,
    };

    this.articles.update(articles => [...articles, newArticle]);

  }
}
