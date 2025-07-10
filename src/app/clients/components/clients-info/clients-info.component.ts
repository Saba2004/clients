import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Client } from '../../interfaces/client.interface';
import { MatTableModule } from '@angular/material/table';
import { Columns } from '../../interfaces/columns.interface';
import { TitleCasePipe } from '@angular/common';


@Component({
  selector: 'app-clients-info',
  imports: [FormsModule,MatTableModule, TitleCasePipe],
  templateUrl: './clients-info.component.html',
  styleUrl: './clients-info.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ClientsInfoComponent {
  @Input({required: true}) client!: Client;
  @Input({ required: true }) columns!: (keyof Columns)[];

  readonly headersColumns = {
    'name': 'имя',
    'surname': 'фамилия',
    'email': 'email',
    'phone': 'телефон'
  };

  ngOnInit() {
    console.log(this.client)
  };

  getObjectKeys(obj: Client) {
    return Object.keys(obj)
  }

}
