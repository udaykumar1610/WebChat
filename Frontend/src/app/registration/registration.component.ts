import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import {ReactiveFormsModule,FormGroup,FormBuilder, Validators} from '@angular/forms';
import { MessageService } from 'primeng/api';
import { User } from '../models/auth.model';
import * as AuthActions from '../store/auth/auth.action';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';
import { ToastModule } from 'primeng/toast';
import { MatIconModule } from '@angular/material/icon';
import { selectAuthError, selectAuthSuccess } from '../store/auth/auth.selectors';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-registration',
  imports: [ReactiveFormsModule, MatFormFieldModule, RouterLink,MatInputModule, MatButtonModule, CommonModule, ToastModule, MatIconModule, RouterLink],
  providers:[MessageService],
  templateUrl: './registration.component.html',
  styleUrl: './registration.component.css'
})
export class RegistrationComponent {
  registerForm!:FormGroup;
  hidePassword = true;
hideConfirmPassword = true;
  constructor(private store:Store,private fb:FormBuilder,private messageService:MessageService,private router:Router){
    this.formFields();
    this.fetchResponse();
  }

  formFields(){
    this.registerForm=this.fb.group({
      name:['',Validators.required],
      email:['',[Validators.required,Validators.email]],
      password:['',[Validators.required,Validators.pattern('^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[$@$!%*?&]).{8,}$')]],
      confirmPassword:['',Validators.required],
      number:[null,[Validators.required,Validators.pattern('^[0-9]{10}$')]],
      gender:['',Validators.required],
      city:['',Validators.required],
      role:['user']
    },{
      Validators:this.paswwordMatchValidator
    })
  }

  paswwordMatchValidator(formGroup:FormGroup){
    const pass=formGroup.get('password')?.value;
    const cofirm=formGroup.get('confirmPassword')?.value;
    return pass===cofirm?null:{mismatch:true}
  }

  fetchResponse(){
    this.store.select(selectAuthSuccess).pipe(takeUntilDestroyed()).subscribe(res=>{
      if(res){
        this.messageService.add({
          severity:'success',
          summary:'Success',
          detail:res || 'Registration is successs'
        });
        this.registerForm.reset();
        setTimeout(()=>{
          this.store.dispatch(AuthActions.clearAuthStatus());
          this.router.navigate(['/login']);
        },2000)
      }
    })

    this.store.select(selectAuthError).pipe(takeUntilDestroyed()).subscribe(errMsg=>{
      if(errMsg){
        this.messageService.add({
          severity:'error',
          summary:'error',
          detail:errMsg || "Registration Failed"
        })
      }
    })
  }

  onSubmit(){
    if(this.registerForm.invalid){
      this.messageService.add({
        severity:'warn',
        summary:'Warn',
        detail:'Fill all the Required Fields'
      })
      return;
     
    }
     const user:User=this.registerForm.value;

     console.log("user",user);
      this.store.dispatch(AuthActions.register({user}));
  }

}

