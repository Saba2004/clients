import {inject, Injectable, Signal} from "@angular/core"
import { ClientState } from "./state/clients.state"
import {delay, finalize, Observable, tap} from "rxjs";
import { Client } from "./interfaces/client.interface";
import { ClientsService } from "./services/clients.service";
import {ClientDialogService} from './services/client-dialog.service';
import {ClientForm} from './interfaces/client-form.interface';
import {MatDialogRef} from '@angular/material/dialog';
import {FormDialogComponent} from './forms/client-form-dialog/client-form-dialog.component';
import {LoadingService} from '../shared/services/loading.service';


type DialogRef = MatDialogRef<FormDialogComponent, ClientForm>;

@Injectable()
export class ClientsFacade {
    private readonly clientService = inject(ClientsService);
    private readonly clientDialogService = inject(ClientDialogService);
    private readonly loadingService = inject(LoadingService);
    private readonly clientState = inject(ClientState);

    readonly clients$ = this.clientState.clients$;

    getClients(): Observable<Client[]> {
      return this.clientService.get().pipe(
        tap(() => this.loadingService.show()),
        delay(1000),
        tap((clients) => {
          this.clientState.clients = clients
          this.loadingService.hide()
        })
      )
    };

    addClient() {
      this.clientDialogService.open().afterClosed().subscribe((data) => {
        this.loadingService.show();
        setTimeout(() => {
          if(data) {
            const id = this.clientState.clients.length;
            const newClient = {...data, id};
            console.log(newClient);
            this.clientState.clients = [...this.clientState.clients, newClient];
          }
          this.loadingService.hide();
        }, 1000)
      });
    }

    editClient(client: Client) {
      this.clientDialogService.open(client).afterClosed().subscribe((data) => {
        this.loadingService.show();
        setTimeout(() => {
          if(data) {
            this.clientState.clients = this.clientState.clients.map((curr) => {
              const currId = curr.id;
              if(currId === client.id) {
                return { ...data, currId}
              }
              return curr;
            })
          }
          this.loadingService.hide();
        }, 1000)
      })
    }

    deleteClient(clients: Client[]) {
      const arrId = clients.map(client => client.id);
      console.log(arrId);
      this.clientState.clients = this.clientState.clients.filter(client => !arrId.includes(client.id));
    }
}
