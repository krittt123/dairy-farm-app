import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Cow } from '../models/cow.model';

@Injectable({
  providedIn: 'root'
})
export class CowService {
  private baseUrl = '/api/v1';

  constructor(private http: HttpClient) {}

  getEligibleForMilking(): Observable<Cow[]> {
    return this.http.get<Cow[]>(`${this.baseUrl}/cows/eligible-for-milking`);
  }
}