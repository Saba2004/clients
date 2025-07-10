import { inject, Injectable } from '@angular/core';
import { filter, map, Observable, of } from 'rxjs';
import { ClientsApiService } from './clients-api.service';
import { Client } from '../interfaces/client.interface';
import { LocalStorageService } from '../../shared/utils/local-storage.service';
import { StorageKey } from '../../shared/enums/storage-key.enum';
import {LiveAnnouncer} from '@angular/cdk/a11y';
import {Sort} from '@angular/material/sort';

@Injectable({
  providedIn: 'root'
})
export class ClientsService {
  private readonly clientsApiService = inject(ClientsApiService);
  private readonly localStorageService = inject(LocalStorageService);

  get(): Observable<Client[]> {
    const clientsFromLocalStorage = this.localStorageService.get<Client[]>(StorageKey.Clients);

    if(clientsFromLocalStorage?.length) {
      return of(clientsFromLocalStorage)
    }

    return this.clientsApiService.get().pipe(
      map(({ users }) => users.map(
        (client, id) => ({...client, id, selected: false})
      ))
    );
  }

  sortTable(sortState: string) {

  }
}
