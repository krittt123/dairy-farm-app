import { Component, OnInit } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';
import { DatePipe } from '@angular/common';
import { Cow, COW_STATUS_LABELS, CowStatus } from '../../core/models/cow.model';
import { CowService } from '../../core/services/cow.service';

@Component({
  selector: 'app-lipovka',
  imports: [MatTableModule, MatIconModule, MatButtonModule, MatTooltipModule, DatePipe],
  templateUrl: './lipovka.html',
  styleUrl: './lipovka.css',
})
export class Lipovka implements OnInit {
  displayedColumns: string[] = [
    'number',
    'name',
    'dateOfBirth',
    'inseminationDate',
    'calvingDate',
    'status',
    'assignedWorker',
    'actions',
  ];

  dataSource: Cow[] = [];

  constructor(private cowService: CowService) {}

  ngOnInit(): void {
    this.cowService.getEligibleForMilking().subscribe({
      next: (data: Cow[]) => {
        this.dataSource = data;
      }
    });
  }

  getStatusLabel(status: CowStatus): string {
    return COW_STATUS_LABELS[status] || status;
  }

  editCow(cow: Cow): void {
    console.log('Edit cow:', cow);
  }

  deleteCow(cow: Cow): void {
    console.log('Delete cow:', cow);
  }
}