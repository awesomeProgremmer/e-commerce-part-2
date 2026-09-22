import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
loginForm : FormGroup;
constructor(private authService:AuthService){
  this.loginForm = new FormGroup({
    email: new FormControl('',[Validators.required, Validators.email]),
    password:new FormControl('',[Validators.required,Validators.maxLength(12), Validators.minLength(8)])

  })



}



onSubmit() {
if(this.loginForm.invalid){
  this.loginForm.markAllAsTouched();
}
  const email = this.loginForm.value.email;
  const password = this.loginForm.value.password; 
console.log(this.loginForm.value);  
  this.authService.login(email, password);
}

}


