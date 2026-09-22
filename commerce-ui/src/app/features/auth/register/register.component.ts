import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {

  registrationForm : FormGroup;

  constructor(private fb:FormBuilder){

    this.registrationForm = this.fb.group({
    name:['',[Validators.required]],
    email:['',[Validators.required,Validators.email]],
     password:['',[Validators.required]]
    });
  }

  onSubmi(){
    console.log(this.registrationForm.value)
  }
}
