import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';
import { DatePipe } from '@angular/common';
import { Cow } from '../../core/models/cow.model';
import { CowService } from '../../core/services/cow.service';

@Component({
  selector: 'app-lipovka',
  imports: [MatTableModule, MatIconModule, MatButtonModule, MatTooltipModule, DatePipe],
  templateUrl: './lipovka.html',
  styleUrl: './lipovka.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Lipovka implements OnInit {
  displayedColumns: string[] = [
    'invNumber',
    'name',
    'dob',
    'breed',
    'currentGroupId',
    'isActive',
    'cullDate',
    'cullReason',
    'createdAt',
    // 'actions0',
    // 'actions',
  ];

  dataSource: Cow[] = [];

  constructor(private cowService: CowService, private cdr: ChangeDetectorRef) {}

  private mapApiCowToModel(apiData: any): Cow {
    return {
      id: apiData.id,
      invNumber: apiData.inv_number,
      name: apiData.name,
      dob: new Date(apiData.dob),
      breed: apiData.breed,
      currentGroupId: apiData.current_group_id,
      isActive: apiData.is_active,
      cullDate: apiData.cull_date ? new Date(apiData.cull_date) : null,
      cullReason: apiData.cull_reason,
      createdAt: apiData.created_at ? new Date(apiData.created_at) : undefined,
    };
  }

  ngOnInit(): void {
    this.cowService.getEligibleForMilking().subscribe({
      next: (data: any) => {
        this.dataSource = (data.data || []).map((item: any) => this.mapApiCowToModel(item));
        this.cdr.detectChanges();
      }
    });
  }

  editCow(cow: Cow): void {
    console.log('Edit cow:', cow);
  }

  deleteCow(cow: Cow): void {
    console.log('Delete cow:', cow);
  }
}
