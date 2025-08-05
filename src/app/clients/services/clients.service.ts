import { inject, Injectable } from '@angular/core';
import { map, Observable, of} from 'rxjs';
import { ClientsApiService } from './clients-api.service';
import { Client } from '../interfaces/client.interface';
import { LocalStorageService } from '../../shared/utils/local-storage.service';
import { StorageKey } from '../../shared/enums/storage-key.enum';
import {ClientState} from '../state/clients.state';
import {ClientForm} from '../interfaces/client-form.interface';

@Injectable({
  providedIn: 'root'
})
export class ClientsService {
  private readonly clientsApiService = inject(ClientsApiService);
  private readonly localStorageService = inject(LocalStorageService);
  private readonly clientState = inject(ClientState);


  get(): Observable<Client[]> {
    const clientsFromLocalStorage = this.localStorageService.get<Client[]>(StorageKey.Clients);

    if(clientsFromLocalStorage?.length) {
      return of(clientsFromLocalStorage)
    }

    return this.clientsApiService.get().pipe(
      map(({ users }) => users.map(
        (client, id) => ({...client, id })
      ))
    );
  }

  edit(editedClient: Client) {
    const editedClientId = editedClient.id;
    this.clientState.clients = this.clientState.clients.map((client) => {
      if(client.id === editedClientId) {
        return editedClient
      }
      return client;
    })
  }

  add(client: ClientForm) {
    const newClientId = new Date().getTime();
    const newClient = { id: newClientId, ...client };
    this.clientState.clients = [...this.clientState.clients, newClient];
  }

  delete(clients: Client[]) {
    const arrId = clients.map(client => client.id);
    this.clientState.clients = this.clientState.clients.filter(client => !arrId.includes(client.id));
  }

}
