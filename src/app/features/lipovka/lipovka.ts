import { Component, OnInit } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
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

  editCow(cow: Cow): void {
    console.log('Edit cow:', cow);
  }

  deleteCow(cow: Cow): void {
    console.log('Delete cow:', cow);
  }
}
