import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

const forbiddenNames = ['Prueba', 'Test', 'Mock', 'Fake'];

export const NameArticleValidator: ValidatorFn = (
  control: AbstractControl,
): ValidationErrors | null => {
  const value = String(control.value ?? '').trim();
  if (!value) {
    return null;
  }

  const isForbidden = forbiddenNames.some(
    (name) => name.toLowerCase() === value.toLowerCase(),
  );

  return isForbidden ? { nameArticle: true } : null;
};
