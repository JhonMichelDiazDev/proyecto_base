// src/app/features/invoices/models/invoice.vm.ts
export interface InvoiceVM {
  id: string;
  issueDate: Date;
  customerName: string;
  total: number;          // ← asegúrate de que exista 'total'
  currency: string;
  lines: {
    id: string;
    description: string;
    qty: number;
    netUnitPrice: number;
    lineAmount: number;
    taxPercent: number;
  }[];
  raw: unknown;
}
