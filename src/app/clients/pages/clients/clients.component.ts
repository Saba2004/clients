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
  readonly loadingService = inject(LoadingService);
  private readonly injector = inject(Injector);



  readonly clients$ = this.clientsFacade.clients$;

  ngOnInit(): void {
    this.initClients();
  };

  initClients() {
    this.clientsFacade.getClients().pipe(takeUntilDestroyed(this.destroyRef)).subscribe()
  }

  onAddClient() {
    this.loadingService.show();
    setTimeout(() => {
      this.clientsFacade.addClient()
      this.loadingService.hide();
    }, 1000)
  }

  onEditClient(client: Client) {
    this.loadingService.show();
    setTimeout(() => {
      this.clientsFacade.editClient(client)
      this.loadingService.hide();
    }, 1000)
  }

  onDeleteClient(deletedClients: Client[]) {
    this.loadingService.show();
    setTimeout(() => {
      this.clientsFacade.deleteClient(deletedClients)
      this.loadingService.hide();
    }, 500)
  }
}
