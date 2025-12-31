import { Component, OnInit } from '@angular/core';
import { Fund } from '../models/fund.model';
import { FundService } from '../services/fund.service';
import { CommonModule } from '@angular/common';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { BehaviorSubject, finalize, map, Observable, switchMap, tap } from 'rxjs';

@Component({
  selector: 'app-funds', standalone: true, imports: [CommonModule, RouterLink],
  templateUrl: './funds.html', styleUrl: './funds.css',
})
export class Funds implements OnInit {
// funds: any[] = [];
// isLoading: boolean = true;

funds$!: Observable<any[]>;
pageNumber = 1;
pageSize = 5;
totalCount = 0;
Math = Math;

private reload$ = new BehaviorSubject<void>(undefined);
funds$1= this.reload$.pipe(
  switchMap(() => this.fundService.getAllFunds())
);


constructor(
  private fundService: FundService,
  private router: Router
){}

loadFunds(){
  this.funds$ = this.fundService.getFunds(this.pageNumber,this.pageSize)
  .pipe(
    tap(res => this.totalCount = res.totalCount),
    map(res => res.items)
  );
}

get totalPages(): number{
  return this.Math.ceil(this.totalCount / this.pageSize);
}

next(){
  this.pageNumber++;
  this.loadFunds();
}

prev(){
  this.pageNumber--;
  this.loadFunds();
}

changeSize(event: Event){
  this.pageSize = +(event.target as HTMLSelectElement).value;
  this.pageNumber = 1;
  this.loadFunds();
}

// constructor(
//   private fundService: FundService,
//   private router: Router
//   ){
//     this.router.events.subscribe(event => {
//       if(event instanceof NavigationEnd && event.url === '/funds'){
//         this.loadFunds();
//       }
//     });
// }

ngOnInit(): void {
  this.loadFunds();
  this.funds$ = this.fundService.getAllFunds();
}

deleteFund(id: string){
  if(!confirm('Are you sure you want to delete this fund?'))
    return;

  this.fundService.deleteFund(id).subscribe({
    next: () => {
      // Refresh list automatically 
      this.reload$.next();
      // this.funds$ = this.fundService.getAllFunds();
    },
    error: err => console.error('Delete failed', err)
  });
}

editFund(id: string){
  this.router.navigate(['/funds/edit',id]);
}

// loadFunds(): void {
//   this.isLoading = true;

//   this.fundService.getAllFunds(). //pipe(finalize(()=> this.isLoading = false)).
//   subscribe({
//     next: (res) => {
//       console.log('RAZ- SUBSCRIBE HIT ✅', res);
//       this.funds = res || []; // 1️⃣ assign data
//       this.isLoading = false; // 2️⃣ STOP loader
//       },
//     error: (err) => {
//       // console.error(err);
//       console.error('SUBSCRIBE ERROR ❌', err);
//       this.isLoading = false; // 3️⃣ STOP loader even on error
//     }
//   });
// }

}
