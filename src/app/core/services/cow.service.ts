import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Cow } from '../models/cow.model';

@Injectable({
  providedIn: 'root'
})
export class CowService {
  // private baseUrl = 'http://localhost:3000/api/v1';
  private baseUrl = 'http://192.168.0.6:3000/api/v1';

  constructor(private http: HttpClient) {}

  getEligibleForMilking(): Observable<Cow[]> {
    return this.http.get<Cow[]>(`${this.baseUrl}/cows/eligible-for-milking`);
  }

  /**
   * Get cows eligible for insemination
   * GET /api/v1/cows/for-insemination
   */
  getForInsemination(): Observable<Cow[]> {
    return this.http.get<Cow[]>(`${this.baseUrl}/cows/for-insemination`);
  }

  /**
   * Get cows due for calving
   * GET /api/v1/cows/due-for-calving
   */
  getDueForCalving(): Observable<Cow[]> {
    return this.http.get<Cow[]>(`${this.baseUrl}/cows/due-for-calving`);
  }

  /**
   * Get cows for dry off
   * GET /api/v1/cows/for-dry-off
   */
  getForDryOff(): Observable<Cow[]> {
    return this.http.get<Cow[]>(`${this.baseUrl}/cows/for-dry-off`);
  }

  /**
   * Get cows with delayed dry off
   * GET /api/v1/cows/delayed-dry-off
   */
  getDelayedDryOff(): Observable<Cow[]> {
    return this.http.get<Cow[]>(`${this.baseUrl}/cows/delayed-dry-off`);
  }
}