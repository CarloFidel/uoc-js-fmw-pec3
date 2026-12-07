import { Routes } from '@angular/router';
import { ArticleItemDetail } from './components/article-item-detail/article-item-detail';
import { ArticleList } from './components/article-list/article-list';
import { ArticleNewTemplate } from './components/article-new-template/article-new-template';
import { ArticleNewReactive } from './components/article-new-reactive/article-new-reactive';

export const routes: Routes = [
  {
    path: '',
    component: ArticleList,
  },
  {
    path: 'articles',
    component: ArticleList,
  },
  {
    path: 'new-article-template',
    component: ArticleNewTemplate,
  },
  {
    path: 'new-article-reactive',
    component: ArticleNewReactive,
  },
  {
    path: 'article/:id',
    component: ArticleItemDetail,
  },
  {
    path: '**',
    redirectTo: '',
  },
];