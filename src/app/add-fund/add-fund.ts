import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { FundService } from '../services/fund.service';
import { Router, RouterLink, RouterModule } from '@angular/router';

@Component({
  selector: 'app-add-fund',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, RouterModule],
  templateUrl: './add-fund.html',
  styleUrl: './add-fund.css',
})
export class AddFund {
form: FormGroup;

constructor (private fb: FormBuilder, private fundService: FundService, private router: Router) 
  {
  this.form = this.fb.group({
  schemeCode: ['', Validators.required],
  schemeName: ['', Validators.required],
  fundType: ['',Validators.required],
  nav : [0,Validators.required],
  expenseRatio: [0,Validators.required]
});
}

submit(){
  if(this.form.invalid) 
    // this.form.markAllAsTouched(); // ?
    return;

  this.fundService.addFund(this.form.value)
  .subscribe({
    next: res => {
      alert('Fund added successfully');
      this.form.reset();
      this.router.navigate(['/funds']);
    },
    error: err => 
    {
      console.error('Add fund failed',err);
      alert('Failed to add fund');
    }
  });
}}
