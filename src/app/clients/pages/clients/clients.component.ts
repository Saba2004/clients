import { ChangeDetectionStrategy, Component, DestroyRef, inject, OnInit } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ClientsFacade } from '../../clients.facade';
import { AsyncPipe } from '@angular/common';
import { ClientsTableComponent } from '../../components/clients-table/clients-table.component';
import {Sort} from '@angular/material/sort';




@Component({
  imports: [AsyncPipe, ClientsTableComponent],
  templateUrl: './clients.component.html',
  styleUrl: './clients.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})

export class ClientsComponent implements OnInit {
  private readonly clientsFacade = inject(ClientsFacade);
  private readonly destroyRef = inject(DestroyRef);

  readonly clients$ = this.clientsFacade.clients$;

  ngOnInit(): void {
    this.initClients();
  };

  initClients() {
    this.clientsFacade.getClients().pipe(takeUntilDestroyed(this.destroyRef)).subscribe()
  }
}
