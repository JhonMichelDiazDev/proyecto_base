// src/app/features/invoices/models/mappers.ts
import { InvoiceDTO } from './invoice.dto';
import { InvoiceVM } from './invoice.vm';

export function mapDtoToVm(dto: InvoiceDTO): InvoiceVM {
  return {
    id: dto.header.InvoiceID,
    issueDate: new Date(dto.header.IssueDate),
    customerName: dto.customer.registration_name,
    total: Number(dto.totals.payable_amount),           // ← aquí 'total'
    currency: dto.totals.currency || dto.header.DocumentCurrencyCode,
    lines: dto.lines.map(l => ({
      id: l.line_id,
      description: l.description,
      qty: Number(l.quantity),
      netUnitPrice: Number(l.net_unit_price),
      lineAmount: Number(l.line_extension_amount),
      taxPercent: Number(l.tax_percent),
    })),
    raw: dto,
  };
}
