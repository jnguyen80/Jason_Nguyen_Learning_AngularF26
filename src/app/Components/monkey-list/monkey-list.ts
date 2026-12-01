import { Component, computed, inject, signal } from '@angular/core';
import { SlicePipe, TitleCasePipe } from '@angular/common';
import { MonkeyListItem } from '../monkey-list-item/monkey-list-item';
import { MonkeyEvent } from '../../shared/models/monkey-event';
import { MonkeyService } from '../../services/monkey';
import { MonkeyForm } from '../monkey-form/monkey-form';
import { ShortenPipe } from '../../pipes/shorten-pipe';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatSnackBar } from '@angular/material/snack-bar';
// import { Highlight } from '../../directives/highlight';

@Component({
  imports: [MonkeyListItem, MonkeyForm, SlicePipe, TitleCasePipe, ShortenPipe, MatPaginatorModule],
  selector: 'app-monkey-list',
  styleUrl: './monkey-list.css',
  templateUrl: './monkey-list.html',
})
export class MonkeyList {
  private monkeyService = inject(MonkeyService);

  private snackBar = inject(MatSnackBar);

  protected monkeys = this.monkeyService.monkeyList;

  protected trickMonkeys = this.monkeyService.trickMonkeys;

  protected trickSummary = this.monkeyService.trickSummary;

  protected apiBaseUrl = this.monkeyService.apiBaseUrl;

  protected unknownTrickCount = this.monkeyService.unknownTrickCount;

  protected unknownTrickMonkeys = this.monkeyService.unknownTrickMonkeys;

  protected isLoading = this.monkeyService.isLoading;

  protected error = this.monkeyService.error;

  protected onMonkeyEvent(event: MonkeyEvent) {
    console.log(event);
    if (event.action === 'removed') {
      this.monkeyService.removeMonkey(event.id);
      this.snackBar.open('Monkey deleted', 'Close', { duration: 3000 });
    }
  }

  protected addMonkey() {
    this.monkeyService.addMonkey({
      id: this.monkeyService.nextId(),
      name: 'Rocket',
      family: 'Mixed',
      region: 'Unknown',
      status: 'Least Concern',
      hasCoolTricks: true,
    });
    this.snackBar.open('Monkey added', 'Close', { duration: 3000 });
  }

  protected pageIndex = signal(0);
  protected pageSize = signal(5);
  protected pageSizeOptions = [5, 10, 20];

  protected pagedMonkeys = computed(() => {
    const start = this.pageIndex() * this.pageSize();
    return this.monkeys().slice(start, start + this.pageSize());
  });

  protected onPage(event: PageEvent): void {
    this.pageIndex.set(event.pageIndex);
    this.pageSize.set(event.pageSize);
  }
}
