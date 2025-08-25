import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDividerModule } from '@angular/material/divider';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { InvoicesService } from '../../services/invoices.service';
import { InvoiceDetailsComponent } from '../../components/invoice-details/invoice-details.component';

@Component({
  selector: 'app-invoices-page',
  standalone: true,
  imports: [
    CommonModule,
    MatFormFieldModule, MatInputModule, MatDividerModule, MatListModule, MatIconModule,
    InvoiceDetailsComponent
  ],
  template: `
  <div class="grid grid-2">
    <!-- Columna izquierda: filtros + lista -->
    <section>
      <h2>Facturas</h2>

      <mat-form-field appearance="outline" style="width:100%; margin-bottom:8px">
        <mat-label>Cliente o ID</mat-label>
        <input
          matInput
          [value]="q()"
          (input)="onSearch($event)"
          placeholder="Buscar..."
          aria-label="Buscar factura por cliente o ID"
        />
      </mat-form-field>

      <mat-divider></mat-divider>

      <mat-nav-list>
        <button
          mat-list-item
          type="button"
          *ngFor="let inv of filtered(); trackBy: trackById"
          (click)="select(inv.id)"
          (keydown.enter)="select(inv.id)"
          (keydown.space)="select(inv.id); $event.preventDefault()"
          [class.active]="selected()?.id === inv.id"
          [attr.aria-current]="selected()?.id === inv.id ? 'true' : null"
          style="border-radius:8px; margin:4px 0"
        >
          <mat-icon matListItemIcon>description</mat-icon>
          <div matListItemTitle class="mono">{{ inv.id }}</div>
          <div matListItemLine class="muted">{{ inv.customerName }}</div>
          <div class="right mono" style="margin-left:auto">
            {{ inv.total | currency:inv.currency:'symbol':'1.0-0':'es-CO' }}
          </div>
        </button>
      </mat-nav-list>

      <div *ngIf="!filtered().length" class="muted" style="padding:8px">Sin resultados</div>
    </section>

    <!-- Columna derecha: detalle -->
    <section>
      <app-invoice-details [invoice]="selected()"></app-invoice-details>
    </section>
  </div>
  `,
  styles: [`
    button.active { background: #e8f0fe; }
  `]
})
export class InvoicesPageComponent implements OnInit {
  private svc = inject(InvoicesService);
  invoices = this.svc.list;
  selected = this.svc.selected;

  q = signal<string>('');

  filtered = computed(() => {
    const term = this.q().toLowerCase().trim();
    if (!term) return this.invoices();
    return this.invoices().filter(i =>
      i.id.toLowerCase().includes(term) ||
      i.customerName.toLowerCase().includes(term)
    );
  });

  ngOnInit(): void {
    this.svc.loadMock();
  }

  select(id: string): void {
    this.svc.select(id);
  }

  trackById = (_: number, inv: { id: string }) => inv.id;

  // ← handler para el input, evita casts en el template
  onSearch(event: Event): void {
    const input = event.target as HTMLInputElement | null;
    this.q.set(input?.value ?? '');
  }
}
