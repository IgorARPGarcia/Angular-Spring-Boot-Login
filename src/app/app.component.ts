import { Component } from '@angular/core';
import { RouterOutlet, Router } from '@angular/router';
import { LoginLayoutComponent } from "./components/login-layout/login-layout.component";
import { NgClass } from "../../node_modules/@angular/common/common_module.d-NEF7UaHr";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'Home Page';

  isSignUp = false;

  constructor(private router : Router){
    this.router.events.subscribe( () => {
      this.isSignUp = this.router.url.includes('signUp');
    });
  }
}
