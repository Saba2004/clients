import { inject, Injectable } from "@angular/core"
import { ClientState } from "./state/clients.state"
import { Observable, tap } from "rxjs";
import { Client } from "./interfaces/client.interface";
import { ClientsService } from "./services/clients.service";
import {Sort} from '@angular/material/sort';


@Injectable({providedIn: "root"})
export class ClientsFacade {
    private readonly clientService = inject(ClientsService);
    private readonly clientState = inject(ClientState);

    readonly clients$ = this.clientState.clients$;

    getClients(): Observable<Client[]> {
        return this.clientService.get().pipe(
            tap((clients) => this.clientState.clients = clients)
        )
    };
}
