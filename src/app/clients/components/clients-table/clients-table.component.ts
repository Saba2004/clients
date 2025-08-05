import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component, computed,
  inject,
  Input,
  OnInit, output,
  Output, Signal, signal,
  ViewChild
} from '@angular/core';
import { Client } from '../../interfaces/client.interface';
import {MatTableDataSource, MatTableModule} from '@angular/material/table';
import { Columns } from '../../interfaces/columns.interface';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { FormsModule } from '@angular/forms';
import {LiveAnnouncer} from '@angular/cdk/a11y';
import {MatSort, MatSortHeader, MatSortModule, Sort} from '@angular/material/sort';
import { SelectionModel } from '@angular/cdk/collections';
import {EventEmitter} from '@angular/core';
import {MatFormField, MatInput, MatLabel} from '@angular/material/input';
import {ConfirmDialogService} from '../../../shared/forms/confirm-dialog/confirm-dialog.service';


@Component({
  selector: 'app-clients-table',
  imports: [MatTableModule, MatIconModule, MatButtonModule, MatCheckboxModule, FormsModule, MatSort, MatSortHeader, MatSortModule, MatLabel, MatFormField, MatInput],
  templateUrl: './clients-table.component.html',
  styleUrl: './clients-table.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ClientsTableComponent implements OnInit, AfterViewInit {
  private _liveAnnouncer = inject(LiveAnnouncer);
  private _clients: Client[] = [];
  private confirmDialogService: ConfirmDialogService = inject(ConfirmDialogService);
  // Инициализируем dataSource с пустым массивом
  dataSource: MatTableDataSource<Client> = new MatTableDataSource<Client>([]);
  selection = new SelectionModel<Client>(true, []);

  selectedClients = signal<Client[]>(this.selection.selected);

  // Вычисляемый сигнал для количества выбранных
  selectedCount = computed(() => this.selectedClients().length);


  @Input()
  set clients(value: Client[]) {
    this._clients = value;
    if (this.dataSource) {
      this.dataSource.data = value;
    }
  }
  get clients(): Client[] {
    return this._clients;
  }


  @Output() clientAdd = new EventEmitter<void>();
  @Output() clientEdit = new EventEmitter<Client>();
  @Output() clientDelete = new EventEmitter<Client[]>();


  @ViewChild(MatSort) sort!: MatSort;

  ngAfterViewInit() {
    this.dataSource.sort = this.sort;
  }

  readonly displayedColumns: (keyof Columns)[] = ['select','name', 'surname', 'email', 'phone'];

  ngOnInit() {
    // Инициализируем данные
    this.dataSource.data = this.clients;
    console.log(this.clients);
  }


  announceSortChange(sortState: Sort) {
    console.log(sortState);
    if (sortState) {
      this._liveAnnouncer.announce(`Sorted ${sortState.direction}ending`)
    } else {
      this._liveAnnouncer.announce('Sorting cleared');
    }
  }

  toggleAllRows() {
    if (this.isAllSelected()) {
      this.selection.clear();
      return;
    }

    this.selection.select(...this.dataSource.data);
  }

  isAllSelected() {
    const numSelected = this.selection.selected.length;
    const numRows = this.dataSource.data.length;
    return numSelected === numRows
  }

  checkboxLabel(row?: Client) {
    if (!row) {
      return `${this.isAllSelected() ? 'deselect' : 'select'} all`;
    }
    return `${this.selection.isSelected(row) ? 'deselect' : 'select'} row ${row.id + 1}`;
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }


  onClientAdd() {
    this.clientAdd.emit()
  }

  onClientEdit(client: Client) {
    this.clientEdit.emit(client);
  }

  onDeleteClient() {
    const selectedSignal = this.selection.selected;
    this.confirmDialogService.confirm(selectedSignal.length).afterClosed().subscribe((data) => {
      if(data) {
        this.clientDelete.emit(selectedSignal);
        this.selection.clear();
      }
    })
  }
}

