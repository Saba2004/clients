import { inject, Injectable } from "@angular/core";
import { BehaviorSubject, Observable } from "rxjs";
import { Client } from "../interfaces/client.interface";
import { LocalStorageService } from "../../shared/utils/local-storage.service";
import { StorageKey } from "../../shared/enums/storage-key.enum";


@Injectable({ providedIn: "root" })
export class ClientState {
    private readonly storage = inject(LocalStorageService);
    
    private readonly clients$$ = new BehaviorSubject<Client[]>([]);
    readonly clients$ = this.clients$$.asObservable();

    get clients(): Client[] {
        return this.clients$$.getValue();
    };

    set clients(clients: Client[]) {
        this.clients$$.next(clients);
        this.storage.set(StorageKey.Clients, clients);
    };
}