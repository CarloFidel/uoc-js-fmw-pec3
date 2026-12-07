import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ArticleItemDetail } from './article-item-detail';

describe('ArticleItemDetail', () => {
  let component: ArticleItemDetail;
  let fixture: ComponentFixture<ArticleItemDetail>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ArticleItemDetail],
    }).compileComponents();

    fixture = TestBed.createComponent(ArticleItemDetail);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
