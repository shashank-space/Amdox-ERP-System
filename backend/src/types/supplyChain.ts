export interface VendorDTO {
  name: string;
  email?: string;
  phone?: string;
  address?: string;
}

export interface PurchaseOrderDTO {
  poNumber: string;
  vendorId: string;
  totalAmount: number;
  status: string;
}