import { createFeatureSelector, createSelector } from "@ngrx/store";
import { AuthState } from "../../models/auth.model";


export const selectAuthState=createFeatureSelector<AuthState>('auth');

export const selectUser=createSelector(selectAuthState,(state)=>state.user);
export const selectLoader=createSelector(selectAuthState,(state)=>state.loading);
export const selectError=createSelector(selectAuthState,(state)=>state.error);

export const selectAuthLoading=createSelector(selectAuthState,(state)=>state.loading);
export const selectAuthSuccess=createSelector(selectAuthState,(state)=>state.success);
export const selectAuthError=createSelector(selectAuthState,(state)=>state.error);