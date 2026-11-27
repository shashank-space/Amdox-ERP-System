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
  Chip,
  CircularProgress,
  Divider,
  Snackbar,
  Stack,
  Typography,
} from "@mui/material";

import AutorenewIcon from "@mui/icons-material/Autorenew";
import RefreshIcon from "@mui/icons-material/Refresh";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

import { getInventory } from "../../services/supplyChainService";

interface InventoryItem {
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
}

const ReorderAutomation = () => {
  const [items, setItems] =
    useState<InventoryItem[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [running, setRunning] =
    useState(false);

  const [error, setError] =
    useState<string | null>(null);

  const [message, setMessage] =
    useState("");

  const [openSnackbar, setOpenSnackbar] =
    useState(false);

  /* ===========================
     LOAD INVENTORY
  =========================== */

  const loadInventory = useCallback(
    async () => {
      try {
        setLoading(true);
        setError(null);

        const response =
          await getInventory();

        const data = Array.isArray(
          response.data
        )
          ? response.data
          : [];

        setItems(data);
      } catch (error) {
        console.error(
          "Failed to load inventory:",
          error
        );

        setError(
          error instanceof Error
            ? error.message
            : "Failed to load inventory"
        );

        setItems([]);
      } finally {
        setLoading(false);
      }
    },
    []
  );

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      void loadInventory();
    }, 0);

    return () => {
      clearTimeout(timeoutId);
    };
  }, [loadInventory]);

  /* ===========================
     REORDER ITEMS
  =========================== */

  const reorderItems = useMemo(
    () =>
      items.filter(
        (item) =>
          Number(item.quantity) <=
          Number(item.reorderLevel)
      ),
    [items]
  );

  /* ===========================
     RUN AUTOMATION
  =========================== */

  const runAutomation = async () => {
    try {
      setRunning(true);
      setError(null);

      /*
       * Refresh from backend before
       * running the reorder calculation.
       */

      const response =
        await getInventory();

      const latestInventory =
        Array.isArray(response.data)
          ? response.data
          : [];

      setItems(latestInventory);

      const itemsToReorder =
        latestInventory.filter(
          (item: InventoryItem) =>
            Number(item.quantity) <=
            Number(item.reorderLevel)
        );

      if (
        itemsToReorder.length === 0
      ) {
        setMessage(
          "Automation completed. No products require reordering."
        );
      } else {
        setMessage(
          `Automation completed. ${itemsToReorder.length} product${
            itemsToReorder.length > 1
              ? "s"
              : ""
          } require${
            itemsToReorder.length === 1
              ? "s"
              : ""
          } reordering.`
        );
      }

      setOpenSnackbar(true);
    } catch (error) {
      console.error(
        "Reorder automation failed:",
        error
      );

      setError(
        error instanceof Error
          ? error.message
          : "Reorder automation failed"
      );
    } finally {
      setRunning(false);
    }
  };

  /* ===========================
     LOADING
  =========================== */

  if (loading) {
    return (
      <Card elevation={3}>
        <CardContent>
          <Box
            sx={{
              minHeight: 200,
              display: "flex",
              justifyContent:
                "center",
              alignItems: "center",
            }}
          >
            <CircularProgress />
          </Box>
        </CardContent>
      </Card>
    );
  }

  /* ===========================
     UI
  =========================== */

  return (
    <>
      <Card
        elevation={3}
        sx={{
          borderRadius: 3,
        }}
      >
        <CardContent sx={{ p: 3 }}>
          {/* HEADER */}

          <Box
            sx={{
              display: "flex",
              justifyContent:
                "space-between",
              alignItems: "center",
              mb: 3,
              gap: 2,
              flexWrap: "wrap",
            }}
          >
            <Box>
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 700,
                }}
              >
                Reorder Automation
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mt: 0.5 }}
              >
                Automatically identify
                inventory that has reached
                its reorder level.
              </Typography>
            </Box>

            <Stack
              direction="row"
              spacing={1}
            >
              <Button
                variant="outlined"
                startIcon={
                  <RefreshIcon />
                }
                onClick={loadInventory}
                disabled={running}
              >
                Refresh
              </Button>

              <Button
                variant="contained"
                startIcon={
                  running ? (
                    <CircularProgress
                      size={18}
                      color="inherit"
                    />
                  ) : (
                    <AutorenewIcon />
                  )
                }
                onClick={
                  runAutomation
                }
                disabled={running}
              >
                {running
                  ? "Running..."
                  : "Run Automation"}
              </Button>
            </Stack>
          </Box>

          {/* ERROR */}

          {error && (
            <Alert
              severity="error"
              sx={{ mb: 3 }}
            >
              {error}
            </Alert>
          )}

          {/* SUMMARY */}

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              mb: 3,
              p: 2,
              borderRadius: 2,
              bgcolor:
                reorderItems.length > 0
                  ? "warning.50"
                  : "success.50",
            }}
          >
            {reorderItems.length >
            0 ? (
              <WarningAmberIcon color="warning" />
            ) : (
              <CheckCircleIcon color="success" />
            )}

            <Box>
              <Typography
                sx={{
                  fontWeight: 600,
                }}
              >
                {reorderItems.length}{" "}
                item
                {reorderItems.length !==
                1
                  ? "s"
                  : ""}{" "}
                require
                {reorderItems.length ===
                1
                  ? "s"
                  : ""}{" "}
                attention
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
              >
                Based on current stock
                and reorder levels.
              </Typography>
            </Box>
          </Box>

          <Divider sx={{ mb: 3 }} />

          {/* EMPTY */}

          {reorderItems.length ===
          0 ? (
            <Box
              sx={{
                py: 5,
                textAlign: "center",
              }}
            >
              <CheckCircleIcon
                color="success"
                sx={{
                  fontSize: 55,
                  mb: 1,
                }}
              />

              <Typography
                variant="h6"
                sx={{ mb: 1 }}
              >
                Inventory levels are
                healthy
              </Typography>

              <Typography
                color="text.secondary"
              >
                No products require
                reordering at this time.
              </Typography>
            </Box>
          ) : (
            /* REORDER ITEMS */

            <Stack spacing={2}>
              {reorderItems.map(
                (item) => {
                  const isOutOfStock =
                    Number(
                      item.quantity
                    ) <= 0;

                  return (
                    <Card
                      key={item._id}
                      variant="outlined"
                      sx={{
                        borderRadius: 2,
                      }}
                    >
                      <CardContent>
                        <Box
                          sx={{
                            display: "flex",
                            justifyContent:
                              "space-between",
                            alignItems:
                              "flex-start",
                            gap: 2,
                          }}
                        >
                          <Box>
                            <Typography
                              variant="h6"
                              sx={{
                                fontWeight: 600,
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
                              Item Code:{" "}
                              {
                                item.itemCode
                              }
                            </Typography>
                          </Box>

                          <Chip
                            label={
                              isOutOfStock
                                ? "Out of Stock"
                                : "Reorder Required"
                            }
                            color={
                              isOutOfStock
                                ? "error"
                                : "warning"
                            }
                          />
                        </Box>

                        <Stack
                          direction={{
                            xs: "column",
                            sm: "row",
                          }}
                          spacing={3}
                          sx={{ mt: 2 }}
                        >
                          <Typography>
                            <strong>
                              Category:
                            </strong>{" "}
                            {item.category ||
                              "—"}
                          </Typography>

                          <Typography>
                            <strong>
                              Warehouse:
                            </strong>{" "}
                            {item.warehouse ||
                              "—"}
                          </Typography>

                          <Typography>
                            <strong>
                              Current:
                            </strong>{" "}
                            {
                              item.quantity
                            }{" "}
                            {item.unit}
                          </Typography>

                          <Typography>
                            <strong>
                              Reorder At:
                            </strong>{" "}
                            {
                              item.reorderLevel
                            }{" "}
                            {item.unit}
                          </Typography>
                        </Stack>

                        {isOutOfStock && (
                          <Alert
                            severity="error"
                            sx={{ mt: 2 }}
                          >
                            This item is
                            completely out
                            of stock.
                          </Alert>
                        )}
                      </CardContent>
                    </Card>
                  );
                }
              )}
            </Stack>
          )}
        </CardContent>
      </Card>

      {/* ===========================
          SNACKBAR
      =========================== */}

      <Snackbar
        open={openSnackbar}
        autoHideDuration={4000}
        onClose={() =>
          setOpenSnackbar(false)
        }
        message={message}
      />
    </>
  );
};

export default ReorderAutomation;