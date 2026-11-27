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

import { createInventoryItem } from "../../services/supplyChainService";

interface Props {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

const AddInventoryDialog = ({
  open,
  onClose,
  onSuccess,
}: Props) => {
  const [form, setForm] = useState({
    sku: "",
    itemName: "",
    quantity: 0,
    reorderLevel: 10,
    unitCost: 0,
  });

  const handleSubmit = async () => {
    try {
      await createInventoryItem(form);

      onSuccess();

      setForm({
        sku: "",
        itemName: "",
        quantity: 0,
        reorderLevel: 10,
        unitCost: 0,
      });

      onClose();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
    >
      <DialogTitle>
        Add Inventory Item
      </DialogTitle>

      <DialogContent>
        <Stack spacing={2} sx={{ mt: 1 }}>
          <TextField
            label="SKU"
            value={form.sku}
            onChange={(e) =>
              setForm({
                ...form,
                sku: e.target.value,
              })
            }
          />

          <TextField
            label="Item Name"
            value={form.itemName}
            onChange={(e) =>
              setForm({
                ...form,
                itemName: e.target.value,
              })
            }
          />

          <TextField
            type="number"
            label="Quantity"
            value={form.quantity}
            onChange={(e) =>
              setForm({
                ...form,
                quantity: Number(e.target.value),
              })
            }
          />

          <TextField
            type="number"
            label="Reorder Level"
            value={form.reorderLevel}
            onChange={(e) =>
              setForm({
                ...form,
                reorderLevel: Number(e.target.value),
              })
            }
          />

          <TextField
            type="number"
            label="Unit Cost"
            value={form.unitCost}
            onChange={(e) =>
              setForm({
                ...form,
                unitCost: Number(e.target.value),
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
          onClick={handleSubmit}
        >
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default AddInventoryDialog;