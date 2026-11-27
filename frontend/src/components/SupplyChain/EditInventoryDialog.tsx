import { useState } from "react";

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Stack,
} from "@mui/material";

import {
  updateInventoryItem,
} from "../../services/supplyChainService";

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

interface Props {
  open: boolean;
  item: InventoryItem | null;
  onClose: () => void;
  onSuccess: () => void;
}

const EditInventoryDialog = ({
  open,
  item,
  onClose,
  onSuccess,
}: Props) => {
  const [form, setForm] = useState<InventoryItem>(
    item ?? {
      _id: "",
      itemName: "",
      quantity: 0,
      reorderLevel: 10,
      sku: "",
      unitCost: 0,
    }
  );

  const handleSave = async () => {
    if (!form._id) {
      return;
    }

    try {
      await updateInventoryItem(
        form._id,
        {
          sku: form.sku ?? "",
          itemName: form.itemName,
          quantity: Number(form.quantity),
          reorderLevel: Number(
            form.reorderLevel
          ),
          unitCost: Number(
            form.unitCost ?? 0
          ),
        }
      );

      onSuccess();
      onClose();
    } catch (error) {
      console.error(
        "Failed to update inventory",
        error
      );
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
    >
      <DialogTitle>
        Edit Inventory Item
      </DialogTitle>

      <DialogContent>
        <Stack
          spacing={2}
          sx={{ mt: 2 }}
        >
          {/* SKU */}

          <TextField
            label="SKU"
            fullWidth
            value={form.sku ?? ""}
            onChange={(e) =>
              setForm({
                ...form,
                sku: e.target.value,
              })
            }
          />

          {/* ITEM NAME */}

          <TextField
            label="Item Name"
            fullWidth
            value={form.itemName}
            onChange={(e) =>
              setForm({
                ...form,
                itemName: e.target.value,
              })
            }
          />

          {/* QUANTITY */}

          <TextField
            label="Quantity"
            type="number"
            fullWidth
            value={form.quantity}
            onChange={(e) =>
              setForm({
                ...form,
                quantity: Number(
                  e.target.value
                ),
              })
            }
          />

          {/* REORDER LEVEL */}

          <TextField
            label="Reorder Level"
            type="number"
            fullWidth
            value={form.reorderLevel}
            onChange={(e) =>
              setForm({
                ...form,
                reorderLevel: Number(
                  e.target.value
                ),
              })
            }
          />

          {/* UNIT COST */}

          <TextField
            label="Unit Cost"
            type="number"
            fullWidth
            value={form.unitCost ?? 0}
            onChange={(e) =>
              setForm({
                ...form,
                unitCost: Number(
                  e.target.value
                ),
              })
            }
          />
        </Stack>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>
          Cancel
        </Button>

        <Button
          variant="contained"
          onClick={() => {
            void handleSave();
          }}
          disabled={!form._id}
        >
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default EditInventoryDialog;