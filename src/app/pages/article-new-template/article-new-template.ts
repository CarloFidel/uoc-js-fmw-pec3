import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-article-new-template',
  imports: [FormsModule],
  templateUrl: './article-new-template.html',
})
export class ArticleNewTemplate {
  readonly imageUrlPattern = '^https?://[A-Za-z0-9].+\\.[A-Za-z]{2,3}.*$';

  onSubmit(articleForm: NgForm): void {
    if (articleForm.invalid) {
      return;
    }
    console.log(articleForm.value);
  }
}
