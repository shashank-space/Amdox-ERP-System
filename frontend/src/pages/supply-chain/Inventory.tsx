import {
  useRef,
  useState,
} from "react";

import {
  Box,
  Typography,
  Button,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";

import InventoryDashboard from "../../components/SupplyChain/InventoryDashboard";
import ReorderAutomation from "../../components/SupplyChain/ReorderAutomation";
import AddInventoryDialog from "../../components/SupplyChain/AddInventoryDialog";

const Inventory = () => {
  /* =========================================================
     DIALOG STATE
  ========================================================= */

  const [open, setOpen] =
    useState(false);

  /* =========================================================
     BUTTON REF
  ========================================================= */

  const addButtonRef =
    useRef<HTMLButtonElement | null>(
      null
    );

  /* =========================================================
     REMOVE CURRENT FOCUS
     
     Prevents MUI aria-hidden warning when
     the Dialog is opened.
  ========================================================= */

  const blurActiveElement = () => {
    const activeElement =
      document.activeElement;

    if (
      activeElement instanceof
      HTMLElement
    ) {
      activeElement.blur();
    }
  };

  /* =========================================================
     OPEN DIALOG
  ========================================================= */

  const handleOpen = () => {
    blurActiveElement();

    setOpen(true);
  };

  /* =========================================================
     CLOSE DIALOG
  ========================================================= */

  const handleClose = () => {
    blurActiveElement();

    setOpen(false);

    /*
     * Let MUI finish closing the dialog
     * before restoring focus.
     */
    window.setTimeout(() => {
      addButtonRef.current?.focus();
    }, 0);
  };

  /* =========================================================
     SUCCESS
     
     DO NOT use window.location.reload().
     
     The dialog itself should close and the child
     components can refresh their own data.
  ========================================================= */

  const handleSuccess = () => {
    blurActiveElement();

    setOpen(false);

    /*
     * Restore focus only after Dialog closes.
     */
    window.setTimeout(() => {
      addButtonRef.current?.focus();
    }, 0);

    /*
     * Dispatch / refresh logic should be handled
     * by AddInventoryDialog or InventoryDashboard.
     *
     * We intentionally do NOT reload the browser.
     */
  };

  /* =========================================================
     RENDER
  ========================================================= */

  return (
    <Box
      sx={{
        p: 3,
        minHeight: "100vh",
        bgcolor: "#f5f7fb",
      }}
    >
      {/* =====================================================
          PAGE HEADER
      ===================================================== */}

      <Box
        sx={{
          display: "flex",
          justifyContent:
            "space-between",
          alignItems: "center",
          mb: 3,
          gap: 2,
        }}
      >
        <Typography
          variant="h4"
          sx={{
            fontWeight: 700,
          }}
        >
          Inventory
        </Typography>

        <Button
          ref={addButtonRef}
          variant="contained"
          startIcon={<AddIcon />}
          onClick={handleOpen}
        >
          Add Item
        </Button>
      </Box>

      {/* =====================================================
          INVENTORY DASHBOARD
      ===================================================== */}

      <InventoryDashboard />

      {/* =====================================================
          REORDER AUTOMATION
      ===================================================== */}

      <Box sx={{ mt: 4 }}>
        <ReorderAutomation />
      </Box>

      {/* =====================================================
          ADD INVENTORY DIALOG
          
          The dialog component controls its own internal
          MUI Dialog. We only control open/close state here.
      ===================================================== */}

      <AddInventoryDialog
        open={open}
        onClose={handleClose}
        onSuccess={handleSuccess}
      />
    </Box>
  );
};

export default Inventory;