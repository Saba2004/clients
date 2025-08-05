import {inject, Injectable} from '@angular/core';
import {MatDialog, MatDialogRef} from '@angular/material/dialog';
import {ConfirmDialogComponent} from './confirm-dialog.component';
import {LoadingService} from '../../services/loading.service';

@Injectable()
export class ConfirmDialogService {
  private readonly dialog = inject(MatDialog);
  private readonly loadingService = inject(LoadingService);

  confirm(
    count: number
  ): MatDialogRef<ConfirmDialogComponent> {
    this.loadingService.hide()
    return this.dialog.open<ConfirmDialogComponent, number, boolean>(ConfirmDialogComponent, {
      data: count,
      width: '400px'
    });
  }
}
