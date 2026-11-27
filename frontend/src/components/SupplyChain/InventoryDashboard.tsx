import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  Grid,
  IconButton,
  LinearProgress,
  Paper,
  TextField,
  Typography,
} from "@mui/material";

import RefreshIcon from "@mui/icons-material/Refresh";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

import {
  getInventory,
  deleteInventoryItem,
} from "../../services/supplyChainService";

import EditInventoryDialog from "./EditInventoryDialog";

/* =========================================================
   TYPES
========================================================= */

export interface InventoryItem {
  _id: string;

  itemCode?: string;

  sku?: string;

  itemName: string;

  category?: string;

  quantity: number;

  unit?: string;

  unitPrice?: number;

  unitCost?: number;

  reorderLevel: number;

  warehouse?: string;

  status?:
    | "In Stock"
    | "Low Stock"
    | "Out of Stock";

  supplier?: string;
}

/* =========================================================
   API RESPONSE TYPE
========================================================= */

interface InventoryApiResponse {
  success?: boolean;
  data?: unknown;
  inventory?: unknown;
}

/* =========================================================
   COMPONENT
========================================================= */

const InventoryDashboard = () => {
  /* =======================================================
     STATE
  ======================================================= */

  const [inventory, setInventory] =
    useState<InventoryItem[]>([]);

  const [loading, setLoading] =
    useState<boolean>(true);

  const [refreshing, setRefreshing] =
    useState<boolean>(false);

  const [error, setError] =
    useState<string | null>(null);

  const [search, setSearch] =
    useState<string>("");

  const [editOpen, setEditOpen] =
    useState<boolean>(false);

  const [selectedItem, setSelectedItem] =
    useState<InventoryItem | null>(null);

  /* =======================================================
     NORMALIZE API RESPONSE
  ======================================================= */

  const extractInventory = (
    response: unknown
  ): InventoryItem[] => {
    if (!response) {
      return [];
    }

    /*
     * Axios response:
     *
     * response.data = {
     *   success: true,
     *   data: [...]
     * }
     */

    if (
      typeof response === "object" &&
      response !== null
    ) {
      const axiosResponse =
        response as {
          data?: unknown;
        };

      const axiosData =
        axiosResponse.data;

      if (Array.isArray(axiosData)) {
        return axiosData as InventoryItem[];
      }

      if (
        axiosData &&
        typeof axiosData === "object"
      ) {
        const apiData =
          axiosData as InventoryApiResponse;

        if (
          Array.isArray(apiData.data)
        ) {
          return apiData.data as InventoryItem[];
        }

        if (
          Array.isArray(
            apiData.inventory
          )
        ) {
          return apiData.inventory as InventoryItem[];
        }
      }
    }

    return [];
  };

  /* =======================================================
     LOAD INVENTORY
  ======================================================= */

  const loadInventory = useCallback(
    async (isRefresh = false) => {
      try {
        if (isRefresh) {
          setRefreshing(true);
        } else {
          setLoading(true);
        }

        setError(null);

        console.log(
          "Loading inventory..."
        );

        const response =
          await getInventory();

        console.log(
          "Inventory API Response:",
          response
        );

        const inventoryData =
          extractInventory(response);

        console.log(
          "Inventory items:",
          inventoryData
        );

        setInventory(
          inventoryData
        );
      } catch (err) {
        console.error(
          "Failed to load inventory:",
          err
        );

        setError(
          "Failed to load inventory. Please try again."
        );

        setInventory([]);
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    []
  );

  /* =======================================================
     INITIAL LOAD
  ======================================================= */

  useEffect(() => {
    let active = true;

    const fetchInventory =
      async () => {
        try {
          const response =
            await getInventory();

          if (!active) {
            return;
          }

          const inventoryData =
            extractInventory(response);

          setInventory(
            inventoryData
          );
        } catch (err) {
          if (!active) {
            return;
          }

          console.error(
            "Failed to load inventory:",
            err
          );

          setError(
            "Failed to load inventory. Please try again."
          );

          setInventory([]);
        } finally {
          if (active) {
            setLoading(false);
          }
        }
      };

    void fetchInventory();

    return () => {
      active = false;
    };
  }, []);

  /* =======================================================
     FILTER INVENTORY
  ======================================================= */

  const filteredInventory =
    useMemo(() => {
      const searchValue =
        search.trim().toLowerCase();

      if (!searchValue) {
        return inventory;
      }

      return inventory.filter(
        (item) => {
          return (
            item.itemName
              ?.toLowerCase()
              .includes(searchValue) ||

            item.itemCode
              ?.toLowerCase()
              .includes(searchValue) ||

            item.sku
              ?.toLowerCase()
              .includes(searchValue) ||

            item.category
              ?.toLowerCase()
              .includes(searchValue) ||

            item.warehouse
              ?.toLowerCase()
              .includes(searchValue)
          );
        }
      );
    }, [inventory, search]);

  /* =======================================================
     SUMMARY
  ======================================================= */

  const totalItems =
    inventory.length;

  const totalStock =
    inventory.reduce(
      (total, item) =>
        total +
        Number(item.quantity || 0),
      0
    );

  const lowStock =
    inventory.filter(
      (item) =>
        Number(item.quantity || 0) <=
        Number(item.reorderLevel || 0)
    ).length;

  const outOfStock =
    inventory.filter(
      (item) =>
        Number(item.quantity || 0) === 0
    ).length;

  const inventoryValue =
    inventory.reduce(
      (total, item) => {
        const price =
          item.unitCost ??
          item.unitPrice ??
          0;

        return (
          total +
          Number(item.quantity || 0) *
            Number(price)
        );
      },
      0
    );

  /* =======================================================
     STATUS
  ======================================================= */

  const getStatus = (
    item: InventoryItem
  ):
    | "In Stock"
    | "Low Stock"
    | "Out of Stock" => {
    const quantity =
      Number(item.quantity || 0);

    const reorderLevel =
      Number(item.reorderLevel || 0);

    if (quantity === 0) {
      return "Out of Stock";
    }

    if (
      quantity <= reorderLevel
    ) {
      return "Low Stock";
    }

    return "In Stock";
  };

  /* =======================================================
     PROGRESS
  ======================================================= */

  const getProgress = (
    item: InventoryItem
  ): number => {
    const quantity =
      Number(item.quantity || 0);

    const reorderLevel =
      Number(item.reorderLevel || 0);

    if (reorderLevel <= 0) {
      return quantity > 0
        ? 100
        : 0;
    }

    const percentage =
      (quantity /
        (reorderLevel * 2)) *
      100;

    return Math.min(
      Math.max(percentage, 0),
      100
    );
  };

  /* =======================================================
     EDIT
  ======================================================= */

  const handleEdit = (
    item: InventoryItem
  ) => {
    setSelectedItem(item);
    setEditOpen(true);
  };

  /* =======================================================
     DELETE
  ======================================================= */

  const handleDelete = async (
    id: string
  ) => {
    const confirmed =
      window.confirm(
        "Delete this inventory item?"
      );

    if (!confirmed) {
      return;
    }

    try {
      setError(null);

      await deleteInventoryItem(id);

      await loadInventory(true);
    } catch (err) {
      console.error(
        "Failed to delete inventory item:",
        err
      );

      setError(
        "Failed to delete inventory item. Please try again."
      );
    }
  };

  /* =======================================================
     EDIT SUCCESS
  ======================================================= */

  const handleEditSuccess =
    async () => {
      setEditOpen(false);
      setSelectedItem(null);

      await loadInventory(true);
    };

  /* =======================================================
     LOADING
  ======================================================= */

  if (loading) {
    return (
      <Box
        sx={{
          minHeight: 300,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  /* =======================================================
     UI
  ======================================================= */

  return (
    <Box>
      {/* =================================================
          ERROR
      ================================================= */}

      {error && (
        <Alert
          severity="error"
          sx={{ mb: 3 }}
        >
          {error}
        </Alert>
      )}

      {/* =================================================
          HEADER
      ================================================= */}

      <Box
        sx={{
          display: "flex",
          justifyContent:
            "space-between",
          alignItems: {
            xs: "stretch",
            md: "center",
          },
          flexDirection: {
            xs: "column",
            md: "row",
          },
          gap: 2,
          mb: 3,
        }}
      >
        <Box>
          <Typography
            variant="h5"
            sx={{
              fontWeight: 700,
              color: "#172554",
            }}
          >
            Inventory Overview
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mt: 0.5 }}
          >
            Monitor stock levels and
            inventory value
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<RefreshIcon />}
          onClick={() =>
            void loadInventory(true)
          }
          disabled={refreshing}
          sx={{
            minWidth: 130,
            alignSelf: {
              xs: "flex-start",
              md: "auto",
            },
          }}
        >
          {refreshing
            ? "Refreshing..."
            : "Refresh"}
        </Button>
      </Box>

      {/* =================================================
          SEARCH
      ================================================= */}

      <Box sx={{ mb: 3 }}>
        <TextField
          fullWidth
          size="small"
          label="Search Inventory"
          placeholder="Search by item name, code, category or warehouse..."
          value={search}
          onChange={(event) =>
            setSearch(
              event.target.value
            )
          }
        />
      </Box>

      {/* =================================================
          SUMMARY CARDS
      ================================================= */}

      <Grid
        container
        spacing={3}
        sx={{ mb: 4 }}
      >
        <Grid
          size={{
            xs: 12,
            sm: 6,
            md: 3,
          }}
        >
          <Paper
            elevation={2}
            sx={{
              p: 3,
              borderRadius: 3,
              height: "100%",
            }}
          >
            <Typography
              variant="subtitle1"
              sx={{
                fontWeight: 600,
              }}
            >
              Total Items
            </Typography>

            <Typography
              variant="h4"
              color="primary"
              sx={{
                mt: 2,
                fontWeight: 700,
              }}
            >
              {totalItems}
            </Typography>
          </Paper>
        </Grid>

        <Grid
          size={{
            xs: 12,
            sm: 6,
            md: 3,
          }}
        >
          <Paper
            elevation={2}
            sx={{
              p: 3,
              borderRadius: 3,
              height: "100%",
            }}
          >
            <Typography
              variant="subtitle1"
              sx={{
                fontWeight: 600,
              }}
            >
              Total Stock
            </Typography>

            <Typography
              variant="h4"
              color="success.main"
              sx={{
                mt: 2,
                fontWeight: 700,
              }}
            >
              {totalStock.toLocaleString()}
            </Typography>
          </Paper>
        </Grid>

        <Grid
          size={{
            xs: 12,
            sm: 6,
            md: 3,
          }}
        >
          <Paper
            elevation={2}
            sx={{
              p: 3,
              borderRadius: 3,
              height: "100%",
            }}
          >
            <Typography
              variant="subtitle1"
              sx={{
                fontWeight: 600,
              }}
            >
              Low Stock
            </Typography>

            <Typography
              variant="h4"
              color="warning.main"
              sx={{
                mt: 2,
                fontWeight: 700,
              }}
            >
              {lowStock}
            </Typography>
          </Paper>
        </Grid>

        <Grid
          size={{
            xs: 12,
            sm: 6,
            md: 3,
          }}
        >
          <Paper
            elevation={2}
            sx={{
              p: 3,
              borderRadius: 3,
              height: "100%",
            }}
          >
            <Typography
              variant="subtitle1"
              sx={{
                fontWeight: 600,
              }}
            >
              Out of Stock
            </Typography>

            <Typography
              variant="h4"
              color="error.main"
              sx={{
                mt: 2,
                fontWeight: 700,
              }}
            >
              {outOfStock}
            </Typography>
          </Paper>
        </Grid>
      </Grid>

      {/* =================================================
          INVENTORY VALUE
      ================================================= */}

      <Card
        elevation={2}
        sx={{
          mb: 4,
          borderRadius: 3,
        }}
      >
        <CardContent>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 600,
            }}
          >
            Inventory Value
          </Typography>

          <Typography
            variant="h4"
            sx={{
              mt: 1,
              fontWeight: 700,
              color: "#2563eb",
            }}
          >
            ₹
            {inventoryValue.toLocaleString(
              "en-IN",
              {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              }
            )}
          </Typography>
        </CardContent>
      </Card>

      {/* =================================================
          EMPTY STATE
      ================================================= */}

      {filteredInventory.length ===
        0 && (
        <Paper
          elevation={2}
          sx={{
            p: 6,
            textAlign: "center",
            borderRadius: 3,
          }}
        >
          <Typography
            variant="h6"
            sx={{
              mb: 1,
              fontWeight: 600,
            }}
          >
            {inventory.length === 0
              ? "No inventory items found"
              : "No matching inventory items"}
          </Typography>

          <Typography color="text.secondary">
            {inventory.length === 0
              ? "Add inventory items to see them here."
              : "Try changing your search."}
          </Typography>
        </Paper>
      )}

      {/* =================================================
          INVENTORY ITEMS
      ================================================= */}

      {filteredInventory.length >
        0 && (
        <Box>
          <Typography
            variant="h6"
            sx={{
              mb: 2,
              fontWeight: 700,
            }}
          >
            Inventory Items
          </Typography>

          <Grid
            container
            spacing={3}
          >
            {filteredInventory.map(
              (item) => {
                const status =
                  getStatus(item);

                const progress =
                  getProgress(item);

                const itemPrice =
                  item.unitCost ??
                  item.unitPrice ??
                  0;

                return (
                  <Grid
                    key={item._id}
                    size={{
                      xs: 12,
                      md: 6,
                    }}
                  >
                    <Card
                      elevation={2}
                      sx={{
                        borderRadius: 3,
                        height: "100%",
                      }}
                    >
                      <CardContent>
                        {/* ITEM HEADER */}

                        <Box
                          sx={{
                            display: "flex",
                            justifyContent:
                              "space-between",
                            alignItems:
                              "flex-start",
                            gap: 2,
                            mb: 2,
                          }}
                        >
                          <Box
                            sx={{
                              minWidth: 0,
                              flex: 1,
                            }}
                          >
                            <Typography
                              variant="h6"
                              sx={{
                                fontWeight: 700,
                              }}
                            >
                              {
                                item.itemName
                              }
                            </Typography>

                            <Typography
                              variant="body2"
                              color="text.secondary"
                            >
                              Code:{" "}
                              {item.itemCode ||
                                item.sku ||
                                "N/A"}
                            </Typography>
                          </Box>

                          <Box
                            sx={{
                              display: "flex",
                              alignItems:
                                "center",
                              gap: 1,
                            }}
                          >
                            {/* STATUS */}

                            <Box
                              sx={{
                                px: 1.5,
                                py: 0.5,
                                borderRadius: 2,

                                backgroundColor:
                                  status ===
                                  "In Stock"
                                    ? "success.light"
                                    : status ===
                                      "Low Stock"
                                    ? "warning.light"
                                    : "error.light",

                                color:
                                  status ===
                                  "In Stock"
                                    ? "success.dark"
                                    : status ===
                                      "Low Stock"
                                    ? "warning.dark"
                                    : "error.dark",

                                fontSize: 12,
                                fontWeight: 700,
                                whiteSpace:
                                  "nowrap",
                              }}
                            >
                              {status}
                            </Box>

                            {/* EDIT */}

                            <IconButton
                              size="small"
                              onClick={() =>
                                handleEdit(
                                  item
                                )
                              }
                              aria-label={`Edit ${item.itemName}`}
                            >
                              <EditIcon fontSize="small" />
                            </IconButton>

                            {/* DELETE */}

                            <IconButton
                              size="small"
                              color="error"
                              onClick={() =>
                                void handleDelete(
                                  item._id
                                )
                              }
                              aria-label={`Delete ${item.itemName}`}
                            >
                              <DeleteIcon fontSize="small" />
                            </IconButton>
                          </Box>
                        </Box>

                        {/* DETAILS */}

                        <Box
                          sx={{
                            display: "grid",
                            gridTemplateColumns:
                              {
                                xs: "1fr",
                                sm: "1fr 1fr",
                              },
                            gap: 2,
                            mb: 3,
                          }}
                        >
                          <Box>
                            <Typography
                              variant="body2"
                              color="text.secondary"
                            >
                              Category
                            </Typography>

                            <Typography
                              sx={{
                                fontWeight: 600,
                              }}
                            >
                              {item.category ||
                                "N/A"}
                            </Typography>
                          </Box>

                          <Box>
                            <Typography
                              variant="body2"
                              color="text.secondary"
                            >
                              Warehouse
                            </Typography>

                            <Typography
                              sx={{
                                fontWeight: 600,
                              }}
                            >
                              {item.warehouse ||
                                "N/A"}
                            </Typography>
                          </Box>

                          <Box>
                            <Typography
                              variant="body2"
                              color="text.secondary"
                            >
                              Quantity
                            </Typography>

                            <Typography
                              sx={{
                                fontWeight: 700,
                              }}
                            >
                              {item.quantity}{" "}
                              {item.unit || ""}
                            </Typography>
                          </Box>

                          <Box>
                            <Typography
                              variant="body2"
                              color="text.secondary"
                            >
                              Reorder Level
                            </Typography>

                            <Typography
                              sx={{
                                fontWeight: 600,
                              }}
                            >
                              {
                                item.reorderLevel
                              }
                            </Typography>
                          </Box>
                        </Box>

                        {/* STOCK PROGRESS */}

                        <Box sx={{ mb: 1 }}>
                          <Box
                            sx={{
                              display: "flex",
                              justifyContent:
                                "space-between",
                              mb: 1,
                            }}
                          >
                            <Typography
                              variant="body2"
                              color="text.secondary"
                            >
                              Stock Level
                            </Typography>

                            <Typography
                              variant="body2"
                              sx={{
                                fontWeight: 600,
                              }}
                            >
                              {Math.round(
                                progress
                              )}
                              %
                            </Typography>
                          </Box>

                          <LinearProgress
                            variant="determinate"
                            value={progress}
                            color={
                              status ===
                              "Out of Stock"
                                ? "error"
                                : status ===
                                  "Low Stock"
                                ? "warning"
                                : "primary"
                            }
                            sx={{
                              height: 8,
                              borderRadius: 5,
                            }}
                          />
                        </Box>

                        {/* PRICE */}

                        <Box
                          sx={{
                            mt: 2,
                            pt: 2,
                            borderTop:
                              "1px solid",
                            borderColor:
                              "divider",
                          }}
                        >
                          <Typography
                            variant="body2"
                            color="text.secondary"
                          >
                            Unit Cost
                          </Typography>

                          <Typography
                            sx={{
                              fontWeight: 700,
                            }}
                          >
                            ₹
                            {Number(
                              itemPrice
                            ).toLocaleString(
                              "en-IN",
                              {
                                minimumFractionDigits:
                                  2,
                                maximumFractionDigits:
                                  2,
                              }
                            )}
                          </Typography>
                        </Box>
                      </CardContent>
                    </Card>
                  </Grid>
                );
              }
            )}
          </Grid>
        </Box>
      )}

      {/* =================================================
          EDIT DIALOG
      ================================================= */}

      <EditInventoryDialog
        key={
          selectedItem?._id ??
          "new"
        }
        open={editOpen}
        item={selectedItem}
        onClose={() => {
          setEditOpen(false);
          setSelectedItem(null);
        }}
        onSuccess={() => {
          void handleEditSuccess();
        }}
      />
    </Box>
  );
};

export default InventoryDashboard;