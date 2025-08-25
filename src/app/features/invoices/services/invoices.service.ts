// src/app/features/invoices/services/invoices.service.ts
import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { InvoiceVM } from '../models/invoice.vm';
import { mapDtoToVm } from '../models/mappers';
import { InvoiceDTO } from '../models/invoice.dto';

// Importa el JSON; Angular/TS soportan resolveJsonModule.
// Tipamos explícitamente para evitar 'any'.
import sample from '../../invoices/mock/sample-invoice.json';
const SAMPLE_INVOICES: InvoiceDTO[] = sample as InvoiceDTO[];

@Injectable({ providedIn: 'root' })
export class InvoicesService {
  private readonly _list = signal<InvoiceVM[]>([]);
  private readonly _selectedId = signal<string | null>(null);

  readonly list = this._list.asReadonly();
  readonly selected = computed(() =>
    this._list().find(i => i.id === this._selectedId()) ?? null
  );

  constructor(private readonly http: HttpClient) {}

  loadMock(): void {
    const arr: InvoiceVM[] = SAMPLE_INVOICES.map(mapDtoToVm);
    this._list.set(arr);
    if (arr.length && !this._selectedId()) {
      this._selectedId.set(arr[0].id);
    }
  }

  select(id: string): void {
    this._selectedId.set(id);
  }
}
