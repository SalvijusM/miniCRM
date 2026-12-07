import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter, Router } from '@angular/router';
import { AuthService } from './auth-service';
import { authGuard } from '../guards/auth-guard';

describe('AuthService', () => {
  let http: HttpTestingController;

  function create() {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([{ path: 'login', children: [] }])] });
    http = TestBed.inject(HttpTestingController);
    return TestBed.inject(AuthService);
  }

  const guard = () => TestBed.runInInjectionContext(() => authGuard({} as any, {} as any));

  beforeEach(() => localStorage.clear());

  it('signIn stores the token, logout clears it', () => {
    const auth = create();
    expect(auth.isLoggedIn()).toBe(false);
    auth.signIn('a@b.lt', '123456').subscribe();
    http.expectOne(r => r.url.includes('accounts:signInWithPassword')).flush({ idToken: 'tok' });
    expect(auth.isLoggedIn()).toBe(true);
    expect(localStorage.getItem('idToken')).toBe('tok');
    auth.logout();
    expect(auth.isLoggedIn()).toBe(false);
    expect(localStorage.getItem('idToken')).toBeNull();
  });

  it('restores login from localStorage (page refresh)', () => {
    localStorage.setItem('idToken', 'tok');
    expect(create().isLoggedIn()).toBe(true);
    expect(guard()).toBe(true);
  });

  it('guard redirects to /login when logged out', () => {
    create();
    expect(TestBed.inject(Router).serializeUrl(guard() as any)).toBe('/login');
  });
});
