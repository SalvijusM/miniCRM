import { HttpErrorResponse } from '@angular/common/http';
import { LoginForm } from './login-form';

const err = (message: string) => new HttpErrorResponse({ status: 400, error: { error: { message } } });

describe('LoginForm.translateError', () => {
  it.each([
    ['EMAIL_EXISTS', 'Toks el. pašto adresas jau užregistruotas'],
    ['INVALID_LOGIN_CREDENTIALS', 'Neteisingas el. pašto adresas arba slaptažodis'],
    ['WEAK_PASSWORD : Password should be at least 6 characters', 'Slaptažodis per silpnas (mažiausiai 6 simboliai)'],
    ['SOMETHING_NEW', 'Nepavyko prisijungti, bandykite dar kartą'],
  ])('%s', (code, text) => expect(LoginForm.translateError(err(code))).toBe(text));

  it('handles network errors without a body', () =>
    expect(LoginForm.translateError(new HttpErrorResponse({ status: 0 }))).toBe('Nepavyko prisijungti, bandykite dar kartą'));
});
