import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { InvoiceVM } from '../../models/invoice.vm';

@Component({
  selector: 'app-invoice-summary-card',
  standalone: true,
  imports: [CommonModule, MatCardModule],
  template: `
  <mat-card appearance="outlined">
    <div class="row">
      <div class="id mono">{{ invoice.id }}</div>
      <div class="total mono right">
        {{ invoice.total | currency:invoice.currency:'symbol':'1.0-0':'es-CO' }}
      </div>
    </div>
    <div class="muted">{{ invoice.customerName }}</div>
    <div class="muted">{{ invoice.issueDate | date:'mediumDate':'':'es-CO' }}</div>
  </mat-card>
  `,
  styles: [`
    .row { display:grid; grid-template-columns: 1fr auto; align-items:center; }
    .id { font-weight:600; }
    .right { text-align:right; }
    .mono { font-feature-settings: 'tnum'; }
    mat-card { padding: 8px 12px; }
  `]
})
export class InvoiceSummaryCardComponent {
  @Input({ required: true }) invoice!: InvoiceVM;
}
