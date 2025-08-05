import {Inject, Injectable, PLATFORM_ID} from '@angular/core';
import { StorageKey } from '../enums/storage-key.enum';
import {isPlatformBrowser} from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class LocalStorageService {

  private storage: Storage | null = null;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    if (isPlatformBrowser(this.platformId)) {
      this.storage = localStorage;
    }
  }

  get<T>(key: StorageKey): T | null {
    const data = this.storage?.getItem(key);

    if(!data) {
      return null
    }

    try {
      return JSON.parse(data) as T;
    } catch {
      return data as T
    }
  };

  set(key: StorageKey, value: unknown): boolean {
    if(!value) {
      return false
    }

    try {
      const item = typeof value === 'object' ? JSON.stringify(value) : String(value)
      this.storage?.setItem(key, item);
      return true
    } catch (err) {
      console.log(err);
      return false;
    }
  };

  removeItem(key: StorageKey): void {
    this.storage?.removeItem(key);
  }
}
