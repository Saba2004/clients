import {ChangeDetectionStrategy, Component, DestroyRef, inject, Injector, OnInit, Signal} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ClientsFacade } from '../../clients.facade';
import { AsyncPipe } from '@angular/common';
import { ClientsTableComponent } from '../../components/clients-table/clients-table.component';

import {ClientDialogService} from '../../services/client-dialog.service';
import {Client} from '../../interfaces/client.interface';
import {ConfirmDialogService} from '../../../shared/forms/confirm-dialog/confirm-dialog.service';
import {LoadingService} from '../../../shared/services/loading.service';
import {MatProgressSpinner} from '@angular/material/progress-spinner';
import {filter, tap} from 'rxjs';


@Component({
  imports: [AsyncPipe, ClientsTableComponent, MatProgressSpinner],
  providers: [ClientDialogService, ClientsFacade, ConfirmDialogService],
  templateUrl: './clients.component.html',
  styleUrl: './clients.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})

export class ClientsComponent implements OnInit {
  private readonly clientsFacade = inject(ClientsFacade);
  private readonly destroyRef = inject(DestroyRef);
  private readonly confirmDialogService = inject(ConfirmDialogService);
  private readonly clientDialogService = inject(ClientDialogService);
  readonly loadingService = inject(LoadingService);

  readonly clients$ = this.clientsFacade.clients$;

  ngOnInit(): void {
    this.initClients();
  };

  initClients() {
    this.clientsFacade.getClients().pipe(takeUntilDestroyed(this.destroyRef)).subscribe()
  }

  onAddClient() {
    this.clientDialogService.open().afterClosed().pipe(
      tap((newClient) => {
        if(newClient) {
          this.clientsFacade.addClient(newClient);
        }
      }),
      takeUntilDestroyed(this.destroyRef)
    ).subscribe();
  }

  onEditClient(client: Client) {
    this.clientDialogService.open(client).afterClosed().pipe(
      tap((data) => {
        if(data) {
          const editedClient = {id: client.id, ...data };
          this.clientsFacade.editClient(editedClient);
        }
      }),
      takeUntilDestroyed(this.destroyRef)
    ).subscribe()
  }

  onDeleteClient(clients: Client[]) {
    const clientLength = clients.length;
    this.confirmDialogService.confirm(clientLength).afterClosed().pipe(
      filter(Boolean),
      tap(() => {
        this.clientsFacade.deleteClient(clients)
      }),
      takeUntilDestroyed(this.destroyRef)
    ).subscribe()
  }
}
