import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { FundService } from '../services/fund.service';

@Component({
  selector: 'app-edit-fund',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './edit-fund.html',
  styleUrl: './edit-fund.css',
})
export class EditFund implements OnInit {
schemeCode!: string;
form!: FormGroup;

constructor(
  private fb: FormBuilder,
  private route: ActivatedRoute,
  private router: Router,
  private fundService: FundService
) {}

ngOnInit(): void {

  this.form = this.fb.group({
    schemeCode: [''],
    schemeName: ['', Validators.required],
    fundType: ['',Validators.required],
    nav: [0,Validators.required],
    expenseRatio: [0],
    isActive: [false]
});


  this.schemeCode = this.route.snapshot.paramMap.get('schemeCode')!;

  this.fundService.getFundBySchemeCode(this.schemeCode)
  .subscribe(response => {
    this.form.patchValue(response);

    // disable schemeCode
    this.form.get('schemeCode')?.disable();
  });
}

updateFund(){
  const payload = this.form.getRawValue(); // get data which includes disabled values too.

  this.fundService.updateFund(payload.schemeCode, payload)
  .subscribe({
    next: ()=> {
      alert('Fund updated successfully');
      this.router.navigate(['/funds']);
    },
    error: err => console.error('Fund updated failed',err)
  });
}
}
