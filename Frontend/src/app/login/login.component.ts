import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { MessageService } from 'primeng/api';
import * as  AuthActions from '../store/auth/auth.action'
import { selectAuthState } from '../store/auth/auth.selectors';
import { Subject, takeUntil } from 'rxjs';
import { ToastModule } from 'primeng/toast';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { CryptoService } from '../service/crypto.service';

@Component({
  selector: 'app-login',
  imports: [ToastModule, ReactiveFormsModule, RouterLink,MatIconModule, MatInputModule, CommonModule, MatFormFieldModule, MatInputModule, MatButtonModule, RouterLink],
  providers:[MessageService],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {


  loginForm!:FormGroup;
  hidePassword:boolean=true;
  loginAttempet:boolean=false;
  constructor(private store:Store,private messageService:MessageService,private fb:FormBuilder,private router:Router,private cryptoService:CryptoService){
    this.formFeilds();
    // this.responseMessage();
  }

  formFeilds(){
    this.loginForm=this.fb.group({
      email:['',[Validators.email,Validators.required]],
      password:['',[Validators.required,Validators.pattern('^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[$@$!%*?&]).{8,}$')]],
    })
  }

private destroy$ = new Subject<void>();

ngOnInit() {


  this.store.select(selectAuthState).pipe(
    takeUntil(this.destroy$)
  ).subscribe((state: any) => {
    // console.log("state",state);
  // console.log("state err",state.error);
  const user=this.cryptoService.decrypt(state.user);
  console.log("user",user);

  if(this.loginAttempet){
    console.log("data",state);
    if (state.success) {
      this.messageService.add({
        severity: 'success',
        summary: 'Success',
        detail: state.message || "login success",
      });
      this.loginForm.reset();
      if(state.user.role==='admin'){
        setTimeout(()=>{
          this.store.dispatch(AuthActions.clearAuthStatus());
        if(state.success){

          this.router.navigate(['/admin']);
        }

      },2000)
      }else{
        setTimeout(()=>{
          this.store.dispatch(AuthActions.clearAuthStatus());

        if(state.success){
          
          this.router.navigate(['/user']);
        }

      },2000)
      }
      
    }
    if (state.error) {

      console.log("err",state.error)
      this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail: state.error || "Invalid credentials",
      });
    }

  }

    
  });
}

ngOnDestroy() {
  this.destroy$.next();
  this.destroy$.complete();
}



  onSubmit(){
    if(this.loginForm.invalid){
       this.messageService.add({
        severity: 'warn',
        summary: 'Warn',
        detail: 'Please enter Email & Password',
      });
      return;
    };


    const {email,password}=this.loginForm.value;
    this.loginAttempet=true;
    this.store.dispatch(AuthActions.login({email,password}));
  }


}
