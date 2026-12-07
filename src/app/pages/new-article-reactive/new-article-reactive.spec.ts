import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NewArticleReactive } from './new-article-reactive';

describe('NewArticleReactive', () => {
  let component: NewArticleReactive;
  let fixture: ComponentFixture<NewArticleReactive>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NewArticleReactive],
    }).compileComponents();

    fixture = TestBed.createComponent(NewArticleReactive);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
