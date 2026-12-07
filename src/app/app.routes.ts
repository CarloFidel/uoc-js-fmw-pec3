import { Routes } from '@angular/router';
import { ArticleItem } from './components/article-item/article-item';
import { ArticleItemDetail } from './components/article-item-detail/article-item-detail';
import { ArticlesList } from './pages/articles-list/articles-list';
import { NewArticle } from './pages/new-article/new-article';
import { NewArticleReactive } from './pages/new-article-reactive/new-article-reactive';

export const routes: Routes = [
    {
        path: '',
        component: ArticleItem,
    },
    {
        path: 'articles',
        component: ArticlesList,
    },
    {
        path: 'new-article-template',
        component: NewArticle,
    },
    {
        path: 'new-article-reactive',
        component: NewArticleReactive,
    },
    {
        path:'**',
        redirectTo: '',
    }
];
