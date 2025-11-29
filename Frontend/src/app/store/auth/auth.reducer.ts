import { createReducer, on } from "@ngrx/store";
import { AuthState } from "../../models/auth.model";
import * as AuthActions from './auth.action';


export const initialState:AuthState={
    user:null,
    loading:false,
    error:null,
    success:null,
    token:null
}

export const authReducer=createReducer(
    initialState,


    on(AuthActions.register,state=>({...state,loading:true,error:null,success:null})),
    on(AuthActions.registerSuccess,(state,{user,message})=>({
        ...state,
        loading:false,
        user,
        error:null,
        success:message
    })),
    on(AuthActions.registerFailure,(state,{error})=>({
        ...state,
        loading:false,
        error,
        success:null
        })),


    //login

    on(AuthActions.login,state=>({...state,loading:true})),
    on(AuthActions.loginSuccess,(state,{user,message,token})=>({
        ...state,
        loading:false,
        user,
        token,
        success:message,
        error:null
    })),
    on(AuthActions.loginFailure,(state,{error})=>({
        ...state,
        loading:false,
        error

    })),

    //logout

    on(AuthActions.logout,state=>({...state,user:null})),


    on(AuthActions.clearAuthStatus,(state)=>({
        ...state,
        success:null,
        error:null
    }))

)


// import { createReducer, on } from '@ngrx/store';
// import { AuthState } from '../../models/auth.model';
// import * as AuthActions from './auth.action';

// export const initialState: AuthState = {
//   user: null,
//   loading: false,
//   error: null
// };

// export const authReducer = createReducer(
//   initialState,

//   // Register
//   on(AuthActions.register, state => ({ ...state, loading: true })),
//   on(AuthActions.registerSuccess, (state, { user }) => ({
//     ...state,
//     loading: false,
//     user,
//     error: null
//   })),
//   on(AuthActions.registerFailure, (state, { error }) => ({
//     ...state,
//     loading: false,
//     error
//   })),

//   // Login
//   on(AuthActions.login, state => ({ ...state, loading: true })),
//   on(AuthActions.loginSuccess, (state, { user }) => ({
//     ...state,
//     loading: false,
//     user,
//     error: null
//   })),
//   on(AuthActions.loginFailure, (state, { error }) => ({
//     ...state,
//     loading: false,
//     error
//   })),

//   // Logout
//   on(AuthActions.logout, state => ({ ...state, user: null }))
// );
