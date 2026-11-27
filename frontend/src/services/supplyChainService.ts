import api from "./api";

/* ===========================
   PURCHASE ORDERS
=========================== */

export const getPurchaseOrders = () =>
  api.get("/supply-chain/purchase-orders");

export const getPurchaseOrder = (id: string) =>
  api.get(`/supply-chain/purchase-orders/${id}`);

export const createPurchaseOrder = (
  data: unknown
) =>
  api.post(
    "/supply-chain/purchase-orders",
    data
  );

export const updatePurchaseOrder = (
  id: string,
  data: unknown
) =>
  api.put(
    `/supply-chain/purchase-orders/${id}`,
    data
  );

export const deletePurchaseOrder = (
  id: string
) =>
  api.delete(
    `/supply-chain/purchase-orders/${id}`
  );

/* ===========================
   INVENTORY
=========================== */

export const getInventory = async () => {
  const response = await api.get(
    "/supply-chain/inventory"
  );

  const responseData = response.data;

  const inventory = Array.isArray(
    responseData
  )
    ? responseData
    : Array.isArray(responseData?.data)
    ? responseData.data
    : Array.isArray(responseData?.inventory)
    ? responseData.inventory
    : [];

  return {
    ...response,
    data: inventory,
  };
};

export const createInventoryItem = (
  data: {
    sku: string;
    itemName: string;
    quantity: number;
    reorderLevel: number;
    unitCost: number;
  }
) =>
  api.post(
    "/supply-chain/inventory",
    data
  );

export const updateInventoryItem = (
  id: string,
  data: {
    sku?: string;
    itemName?: string;
    quantity?: number;
    reorderLevel?: number;
    unitCost?: number;
  }
) =>
  api.put(
    `/supply-chain/inventory/${id}`,
    data
  );

export const deleteInventoryItem = (
  id: string
) =>
  api.delete(
    `/supply-chain/inventory/${id}`
  );

/* ===========================
   VENDORS
=========================== */

export const getVendors = () =>
  api.get("/supply-chain/vendors");

export const getSuppliers = () =>
  api.get("/supply-chain/suppliers");