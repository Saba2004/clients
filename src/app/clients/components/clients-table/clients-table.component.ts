import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component, DestroyRef, ElementRef,
  inject,
  Input,
  OnInit, Output, ViewChild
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
import {debounceTime, distinctUntilChanged, fromEvent, map, tap} from 'rxjs';
import {takeUntilDestroyed} from '@angular/core/rxjs-interop';


@Component({
  selector: 'app-clients-table',
  imports: [MatTableModule, MatIconModule, MatButtonModule, MatCheckboxModule, FormsModule, MatSort, MatSortHeader, MatSortModule, MatLabel, MatFormField, MatInput],
  providers: [ConfirmDialogService],
  templateUrl: './clients-table.component.html',
  styleUrl: './clients-table.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ClientsTableComponent implements OnInit, AfterViewInit {
  private _liveAnnouncer = inject(LiveAnnouncer);
  private readonly destroyRef$ = inject(DestroyRef);
  readonly dataSource: MatTableDataSource<Client> = new MatTableDataSource<Client>([]);
  readonly selection = new SelectionModel<Client>(true, []);


  @Input()
  set clients(value: Client[]) {
    this.dataSource.data = value;
  }


  @Output() clientAdd = new EventEmitter<void>();
  @Output() clientEdit = new EventEmitter<Client>();
  @Output() clientsDelete = new EventEmitter<Client[]>();


  @ViewChild(MatSort) sort!: MatSort;
  @ViewChild('inputElement', { static: true }) inputElement!: ElementRef<HTMLInputElement>;

  ngAfterViewInit() {
    this.dataSource.sort = this.sort;
  }

  readonly displayedColumns: (keyof Columns)[] = ['select','name', 'surname', 'email', 'phone'];

  ngOnInit() {
    this.applyFilter().subscribe()
  }

  announceSortChange(sortState: Sort) {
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

  applyFilter() {
    return fromEvent(this.inputElement.nativeElement, 'input').pipe(
      map((event: Event) => (event.target as HTMLInputElement).value.trim()),
      debounceTime(500),
      distinctUntilChanged(),
      tap((value) => this.dataSource.filter = value.toLowerCase()),
      takeUntilDestroyed(this.destroyRef$),
    )
  }

  onClientAdd() {
    this.clientAdd.emit()
  }

  onClientEdit(client: Client) {
    this.clientEdit.emit(client);
  }

  onDeleteClient() {
    const selected = this.selection.selected;
    this.clientsDelete.emit(selected);
  }
}

