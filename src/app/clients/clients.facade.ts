import {inject, Injectable} from "@angular/core"
import { ClientState } from "./state/clients.state"
import {delay, Observable, tap} from "rxjs";
import { Client } from "./interfaces/client.interface";
import { ClientsService } from "./services/clients.service";
import {LoadingService} from '../shared/services/loading.service';
import {ClientForm} from './interfaces/client-form.interface';



@Injectable()
export class ClientsFacade {
    private readonly clientService = inject(ClientsService);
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

    addClient(newClient: ClientForm) {
      this.clientService.add(newClient);
    }

    editClient(editedClient: Client) {
      this.clientService.edit(editedClient)
    }

    deleteClient(clients: Client[]) {
      this.clientService.delete(clients)
    }
}
