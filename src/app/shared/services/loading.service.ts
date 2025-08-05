import {Injectable, signal} from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LoadingService {
  private isLoading = signal<boolean>(false);
  isLoadingSignal = this.isLoading.asReadonly();

  show() {
    this.isLoading.set(false)
  }

  hide() {
    this.isLoading.set(true)
  }
}
