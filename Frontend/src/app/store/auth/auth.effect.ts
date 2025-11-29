
import { Injectable, inject } from '@angular/core';
import { createEffect, ofType, Actions } from '@ngrx/effects';
import * as AuthActions from './auth.action';
import { AuthService } from '../../service/auth.service';
import { mergeMap, map, catchError, tap, of, delay } from 'rxjs';

@Injectable()
export class AuthEffects {
  private actions$ = inject(Actions);
  private authService = inject(AuthService);

  // Register Effect
  register$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.register),
      mergeMap(({ user }) =>
        this.authService.register(user).pipe(
          map(res => AuthActions.registerSuccess({ user: res.user,message:res.message })),
          catchError(err =>
            of(AuthActions.registerFailure({ error: err.error?.message || 'Unknown Error' }))
          )
        )
      )
    )
  );

  // Login Effect
  login$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.login),
      mergeMap(({ email, password }) =>
        this.authService.login({ email, password }).pipe(
          tap(res => {
            console.log("res",res);
            sessionStorage.setItem('token', res.token);
            sessionStorage.setItem('user', JSON.stringify(res.user));
          }),
          map(res => AuthActions.loginSuccess({ user: res.user ,message:res.message,token:res.token})),
          catchError(err =>
            of(AuthActions.loginFailure({ error: err.error?.message || 'Unknown Error' }))
          )
        )
      )
    )
  );



  clearAuthStatus$=createEffect(()=>
  this.actions$.pipe(
    ofType(AuthActions.registerSuccess,AuthActions.registerFailure),
    delay(3000),
    map(()=>AuthActions.clearAuthStatus())
  ))
}
