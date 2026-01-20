import { Component, signal } from '@angular/core';
import { SignUpComponent } from '../sign-up/sign-up.component';
import { RouterLink } from "@angular/router";
import { ReactiveFormsModule, FormBuilder, Validators, Form, FormGroup } from '@angular/forms';

@Component({
  standalone: true,
  selector: 'app-login-layout',
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './login-layout.component.html',
  styleUrl: './login-layout.component.css'
})

export class LoginLayoutComponent {
  loginForm : FormGroup;

  constructor(private fb: FormBuilder){
    this.loginForm = this.fb.group({
      email: ['', [Validators.email, Validators.required]],
      password: ['', Validators.required]
    });
  }

  onSubmit(){
    if(this.loginForm.valid){
      console.log(this.loginForm.value)
    }
  }

}

