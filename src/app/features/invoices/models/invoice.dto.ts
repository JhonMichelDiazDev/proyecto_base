export interface InvoiceDTO {
  header: {
    InvoiceID: string;
    IssueDate: string; // ISO
    UUID: string;
    UUID_schemeName: string;
    InvoiceTypeCode: string;
    DocumentCurrencyCode: string;
  };
  supplier: { id: string; registration_name: string; };
  customer: { id: string; registration_name: string; };
  taxes: { iva_total: number; iva_by_rate: Record<string, number>; };
  totals: { payable_amount: string; currency: string; };
  lines: {
    line_id: string;
    description: string;
    quantity: string;
    unit_code: string;
    net_unit_price: string;
    line_extension_amount: string;
    tax_percent: string;
  }[];
}
