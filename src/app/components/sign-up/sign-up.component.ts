import { Component } from '@angular/core';
import { RouterLink } from "@angular/router";
import { ɵInternalFormsSharedModule, ReactiveFormsModule, FormBuilder, FormGroup, EmailValidator, Validators, AbstractControl, ValidationErrors } from "@angular/forms";
import { NgIf } from "@angular/common";

  export function passwordsMatch(control: AbstractControl): ValidationErrors | null {
    const password = control.get('password')?.value;
    const confirm = control.get('confirmPassword')?.value;

    if(!password || !confirm) return null;

    return password === confirm ? null : {passwordMisMatch : true};
  }

@Component({
  selector: 'app-sign-up',
  imports: [RouterLink, ɵInternalFormsSharedModule, ReactiveFormsModule, NgIf],
  templateUrl: './sign-up.component.html',
  styleUrl: './sign-up.component.css'
})


export class SignUpComponent {
  showPasswordRules = false;
  showConfirmPassRules = false;
  showEmailRules = false;
  signUpForm : FormGroup;

  constructor(private fb : FormBuilder){
    this.signUpForm = this.fb.group({
      email: ['', [Validators.email, Validators.required]],
      password: ['', [Validators.required, Validators.minLength(8), Validators.maxLength(16)]],
      confirmPassword: ['', Validators.required]
    }, {validators: passwordsMatch})

  }

  onSubmit(){
    if(this.signUpForm.valid){
      console.log(this.signUpForm.value)
    }
  }

  get password(){
    return this.signUpForm.get('password');
  }

  get confirmPassword(){
    return this.signUpForm.get('confirmPassword')
  }

  get email(){
    return this.signUpForm.get('email');
  }

  emailIsValid(){
    if(this.email?.valid){
      this.showEmailRules = true;
    }
    else if (this.email?.invalid){
      this.showEmailRules = false;
    }
  }

  passwordIsValid(){
    if(this.password?.valid){
      this.showPasswordRules = false;
    }
    else if(this.password?.invalid){
      this.showPasswordRules = true;
    }
  }

  confirmPassIsValid(){
    if(this.confirmPassword?.valid){
      this.showConfirmPassRules = false;
    }
    else if(this.confirmPassword?.invalid){
      this.showConfirmPassRules = true;
    }
  }



  }




