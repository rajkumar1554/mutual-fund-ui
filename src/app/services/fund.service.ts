import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { Fund } from "../models/fund.model";
import { environment } from "../../environments/environment";
import { PagedResult } from "../models/PagedResult";

@Injectable({providedIn:'root'})
export class FundService {
    private baseUrl = environment.apiUrl;

    constructor(private http: HttpClient) {
        console.log('RAZ - API URL:', environment.apiUrl);
    }

    getAllFunds(): Observable<any[]>{
        // return this.http.get<Fund[]>(`${this.baseUrl}/api/Funds`);
        return this.http.get<any[]>('https://localhost:7044/api/Funds');
    }

    addFund(fund: any): Observable<any>{
        return this.http.post(`${this.baseUrl}/api/MutualFunds`,fund);
    }

    deleteFund(id: string): Observable<void>{
        debugger;
        console.log('RAZ - API delete URL:', `${this.baseUrl}/api/MutualFunds/${id}`);
        return this.http.delete<void>(`${this.baseUrl}/api/MutualFunds/${id}`);
    }

    // get reloaded funds list after delete & update actions
    getReloadedFunds(){
        return this.http.get<Fund[]>(`${this.baseUrl}/api/MutualFunds`);
    }

    updateFund(schemeCode: string, payload: any){
        return this.http.put(
            `${this.baseUrl}/api/MutualFunds/${schemeCode}`, payload
        );
    }

    getFundBySchemeCode(schemeCode: string){
        return this.http.get<any>(
            `${this.baseUrl}/api/MutualFunds/GetBySchemeCode/${schemeCode}`
        );
    }

    getFunds(page = 1, size = 5) {
        return this.http.get<PagedResult<Fund>>(
    `${this.baseUrl}/api/MutualFunds/paged?pageNumber=${page}&pageSize=${size}`
  );
}

}