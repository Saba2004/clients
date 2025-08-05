import {inject, Injectable} from '@angular/core';
import {MatDialog, MatDialogRef} from '@angular/material/dialog';
import {FormDialogComponent} from '../forms/client-form-dialog/client-form-dialog.component';
import {ClientForm} from '../interfaces/client-form.interface';

@Injectable()
export class ClientDialogService {
  private readonly dialog = inject(MatDialog);

  open(data?: ClientForm): MatDialogRef<FormDialogComponent, ClientForm> {
    return this.dialog.open<FormDialogComponent, ClientForm | undefined, ClientForm>(FormDialogComponent, {
      data
    })
  }
}
