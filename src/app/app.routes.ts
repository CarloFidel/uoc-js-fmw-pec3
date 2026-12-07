import { Routes } from '@angular/router';
import { ArticleList } from './components/article-list/article-list';
import { ArticleNewTemplate } from './pages/article-new-template/article-new-template';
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
    path: '**',
    redirectTo: '',
  },
];