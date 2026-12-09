import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { NameArticleValidator } from '../../validators/name-article.validator';

@Component({
  selector: 'app-article-new-reactive',
  imports: [ReactiveFormsModule],
  templateUrl: './article-new-reactive.html',
})
export class ArticleNewReactive {
  private readonly fb = inject(FormBuilder);

  readonly imageUrlPattern = '^https?://[A-Za-z0-9].+\\.[A-Za-z]{2,3}.*$';

  articleForm = this.fb.group({
    name: ['', [Validators.required, NameArticleValidator]],
    price: [null as number | null, [Validators.required, Validators.min(0.1)]],
    imageUrl: [
      '',
      [Validators.required, Validators.pattern(this.imageUrlPattern)],
    ],
    isOnSale: [false],
  });

  onSubmit(): void {
    this.articleForm.markAllAsTouched();
    if (this.articleForm.invalid) {
      return;
    }
    console.log(this.articleForm.value);
  }
}
