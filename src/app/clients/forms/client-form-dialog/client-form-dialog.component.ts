import {ChangeDetectionStrategy, Component, inject} from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {
  MAT_DIALOG_DATA,
  MatDialogActions, MatDialogClose,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle
} from '@angular/material/dialog';
import {MatError, MatFormField, MatInput, MatLabel} from '@angular/material/input';
import {MatButton} from '@angular/material/button';
import {ClientForm} from '../../interfaces/client-form.interface';
import {MatIcon} from '@angular/material/icon';

@Component({
  imports: [
    MatDialogActions,
    MatError,
    MatLabel,
    MatDialogContent,
    MatFormField,
    MatButton,
    ReactiveFormsModule,
    MatInput,
    MatDialogTitle,
    MatIcon,
    MatDialogClose
  ],
  templateUrl: './client-form-dialog.component.html',
  styleUrl: './client-form-dialog.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FormDialogComponent {
  private readonly fb = inject(FormBuilder);
  private readonly dialogRef: MatDialogRef<FormDialogComponent, ClientForm> = inject(MatDialogRef<FormDialogComponent>);
  data: ClientForm = inject(MAT_DIALOG_DATA)


  form!: FormGroup;

  constructor() {
    this.form = this.fb.group({
      name: [this.data ? this.data.name : null, [Validators.required]],
      surname: [this.data ? this.data.surname : null, [Validators.required]],
      email: [this.data ? this.data.email : null, [Validators.required]],
      phone: [this.data ? this.data.phone : null, [Validators.required]],
    })
  }

  onSave() {
    if (this.form.valid) {
      this.dialogRef.close(this.form.value);
    }
  }
}
