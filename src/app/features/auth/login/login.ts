import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Auth } from '../../../core/services/auth';


@Component({
  // selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  form: FormGroup;

constructor(
private fb: FormBuilder,
private authService: Auth,
private router: Router
){
  this.form = this.fb.group({
  userName: [''],
  password: ['']
});
}

login(){
  this.authService.login(this.form.value as any)
  .subscribe(response => {
    this.authService.saveTokens(response);
    // this.router.navigate(['/funds']); // redirecting to next component 
    this.router.navigate(['/addfund']); // redirecting to next component
  });
}

}
