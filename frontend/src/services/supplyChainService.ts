import api from "./api";

const unwrapList = <T>(responseData: unknown): T[] => {
  if (Array.isArray(responseData)) return responseData as T[];
  if (
    typeof responseData === "object" &&
    responseData !== null &&
    "data" in responseData &&
    Array.isArray((responseData as { data?: unknown }).data)
  ) {
    return (responseData as { data: T[] }).data;
  }
  return [];
};

/* ===========================
   PURCHASE ORDERS (/supply-chain/po)
=========================== */

export const getPurchaseOrders = async () => {
  const response = await api.get("/supply-chain/po");
  return { ...response, data: unwrapList(response.data) };
};

export const getPurchaseOrder = (id: string) =>
  api.get(`/supply-chain/po/${id}`);

export const createPurchaseOrder = async (data: {
  vendor?: string;
  vendorId?: string;
  poNumber?: string;
  orderDate?: string;
  totalAmount?: number;
  status?: string;
}) => {
  let vendorId = data.vendorId;

  // Ensure vendorId ObjectId exists even on older deployed backend schemas
  if (!vendorId && data.vendor) {
    const vendorsRes = await getVendors();
    const vendors = vendorsRes.data as Array<{
      _id: string;
      vendorName?: string;
      name?: string;
    }>;
    const match = vendors.find(
      (v) =>
        (v.vendorName || v.name || "").toLowerCase() ===
        data.vendor!.trim().toLowerCase()
    );
    if (match) {
      vendorId = match._id;
    } else {
      const createdVendor = await createVendor({
        vendorName: data.vendor.trim(),
        vendorCode: `VND-${Date.now().toString().slice(-6)}`,
        status: "ACTIVE",
      });
      const createdObj = createdVendor.data?.data ?? createdVendor.data;
      vendorId = createdObj?._id;
    }
  }

  return api.post("/supply-chain/po", {
    ...data,
    vendorId,
    poNumber: data.poNumber || `PO-${Date.now().toString().slice(-6)}`,
  });
};

export const updatePurchaseOrder = (id: string, data: unknown) =>
  api.put(`/supply-chain/po/${id}`, data);

export const updatePurchaseOrderStatus = (id: string, status: string) =>
  api.patch(`/supply-chain/po/${id}/status`, { status });

export const deletePurchaseOrder = (id: string) =>
  api.delete(`/supply-chain/po/${id}`);

/* ===========================
   INVENTORY
=========================== */

export const getInventory = async () => {
  const response = await api.get("/supply-chain/inventory");

  const responseData = response.data;

  const inventory = Array.isArray(responseData)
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

export const createInventoryItem = (data: {
  sku: string;
  itemName: string;
  quantity: number;
  reorderLevel: number;
  unitCost: number;
}) => api.post("/supply-chain/inventory", data);

export const updateInventoryItem = (
  id: string,
  data: {
    sku?: string;
    itemName?: string;
    quantity?: number;
    reorderLevel?: number;
    unitCost?: number;
  }
) => api.put(`/supply-chain/inventory/${id}`, data);

export const deleteInventoryItem = (id: string) =>
  api.delete(`/supply-chain/inventory/${id}`);

/* ===========================
   VENDORS & SUPPLIERS (/supply-chain/vendors)
=========================== */

export const getVendors = async () => {
  const response = await api.get("/supply-chain/vendors");
  return { ...response, data: unwrapList(response.data) };
};

export const createVendor = (data: {
  vendorCode?: string;
  vendorName: string;
  email?: string;
  phone?: string;
  address?: string;
  status?: "ACTIVE" | "INACTIVE";
}) =>
  api.post("/supply-chain/vendors", {
    ...data,
    vendorCode: data.vendorCode?.trim() || `VND-${Date.now().toString().slice(-6)}`,
  });

export const getSuppliers = async () => {
  const response = await api.get("/supply-chain/vendors");
  return { ...response, data: unwrapList(response.data) };
};
