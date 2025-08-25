import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatDividerModule } from '@angular/material/divider';
import { InvoiceVM } from '../../models/invoice.vm';

@Component({
  selector: 'app-invoice-details',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatTableModule, MatDividerModule],
  template: `
  <mat-card *ngIf="invoice; else empty">
    <mat-card-header>
      <mat-card-title>Factura {{ invoice!.id }}</mat-card-title>
      <mat-card-subtitle>
        {{ invoice!.issueDate | date:'mediumDate':'':'es-CO' }} · {{ invoice!.customerName }}
      </mat-card-subtitle>
    </mat-card-header>

    <mat-card-content>
      <div class="table-wrap">
        <table mat-table [dataSource]="invoice!.lines" class="dense">
          <ng-container matColumnDef="description">
            <th mat-header-cell *matHeaderCellDef class="sticky">Descripción</th>
            <td mat-cell *matCellDef="let l">{{ l.description }}</td>
          </ng-container>

          <ng-container matColumnDef="qty">
            <th mat-header-cell *matHeaderCellDef class="sticky right">Cant.</th>
            <td mat-cell *matCellDef="let l" class="right mono">{{ l.qty }}</td>
          </ng-container>

          <ng-container matColumnDef="unit">
            <th mat-header-cell *matHeaderCellDef class="sticky right">Unitario</th>
            <td mat-cell *matCellDef="let l" class="right mono">
              {{ l.netUnitPrice | currency:invoice!.currency:'symbol':'1.0-0':'es-CO' }}
            </td>
          </ng-container>

          <ng-container matColumnDef="amount">
            <th mat-header-cell *matHeaderCellDef class="sticky right">Importe</th>
            <td mat-cell *matCellDef="let l" class="right mono">
              {{ l.lineAmount | currency:invoice!.currency:'symbol':'1.0-0':'es-CO' }}
            </td>
          </ng-container>

          <tr mat-header-row *matHeaderRowDef="cols"></tr>
          <tr mat-row *matRowDef="let row; columns: cols;" class="row"></tr>
        </table>
      </div>

      <mat-divider style="margin:8px 0"></mat-divider>

      <div class="totals">
        <div class="label">Total</div>
        <div class="value mono">
          {{ invoice!.total | currency:invoice!.currency:'symbol':'1.0-0':'es-CO' }}
        </div>
      </div>
    </mat-card-content>
  </mat-card>

  <ng-template #empty>
    <mat-card><mat-card-content class="muted">Selecciona una factura para ver el detalle.</mat-card-content></mat-card>
  </ng-template>
  `,
  styles: [`
    .table-wrap { overflow:auto; border-radius:8px; }
    table { width:100%; border-collapse: separate; border-spacing:0; }
    th, td { padding: 8px 12px; vertical-align: top; }
    tr.row:nth-child(even) td { background: #fafafa; }
    .sticky { position: sticky; top: 0; background: #fff; z-index: 1; }
    .totals { display:grid; grid-template-columns: 1fr auto; align-items:center; }
    .label { font-weight: 600; }
    .value { font-size: 1.15rem; }
    .right { text-align:right; }
    .mono { font-feature-settings: 'tnum'; }
    .dense th, .dense td { padding-top:6px; padding-bottom:6px; }
  `]
})
export class InvoiceDetailsComponent {
  @Input() invoice: InvoiceVM | null = null;
  cols = ['description','qty','unit','amount'];
}
