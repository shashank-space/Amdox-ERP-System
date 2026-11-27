export interface Vendor {
  _id: string;

  vendorCode: string;
  vendorName: string;

  contactPerson: string;

  email: string;
  phone: string;

  address: string;

  status: "Active" | "Inactive";

  createdAt: string;
  updatedAt: string;
}

export interface Inventory {
  _id: string;

  itemCode: string;
  itemName: string;

  category: string;

  quantity: number;

  unit: string;

  unitPrice: number;

  reorderLevel: number;

  warehouse: string;

  status:
    | "In Stock"
    | "Low Stock"
    | "Out of Stock";

  createdAt: string;
  updatedAt: string;
}

export interface PurchaseOrder {
  _id: string;

  poNumber: string;

  vendorId: string;

  orderDate: string;

  expectedDeliveryDate: string;

  totalAmount: number;

  status:
    | "Draft"
    | "Pending"
    | "Approved"
    | "Delivered"
    | "Cancelled";

  createdAt: string;
  updatedAt: string;
}

export interface GoodsReceipt {
  _id: string;

  purchaseOrderId: string;

  receiptNumber: string;

  receivedDate: string;

  receivedBy: string;

  remarks?: string;

  createdAt: string;
  updatedAt: string;
}

export interface Forecast {
  _id: string;

  itemId: string;

  forecastPeriod: string;

  predictedDemand: number;

  confidence: number;

  generatedOn: string;

  createdAt: string;
  updatedAt: string;
}

export interface SupplyChainDashboard {
  totalInventoryItems: number;

  lowStockItems: number;

  totalVendors: number;

  pendingPurchaseOrders: number;

  completedPurchaseOrders: number;

  inventoryValue: number;

  forecastAccuracy: number;
}