export interface InvoiceDTO {
  invoiceNumber: string;
  customerName: string;
  invoiceDate?: Date;
  dueDate?: Date;
  totalAmount: number;
  paidAmount?: number;
  status?: string;
}