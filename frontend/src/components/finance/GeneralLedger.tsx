import {
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  InputAdornment,
  Snackbar,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";

import {
  Add,
  Delete,
  Edit,
  Search,
} from "@mui/icons-material";

import {
  useDispatch,
  useSelector,
} from "react-redux";

import type { AppDispatch } from "../../store/store";

import {
  createLedgerEntry,
  deleteLedgerEntry,
  fetchGeneralLedger,
  selectFinanceError,
  selectFinanceLoading,
  selectGeneralLedger,
  updateLedgerEntry,
} from "../../store/slices/financeSlice";

import type {
  GeneralLedger as GeneralLedgerType,
} from "../../types/finance";

/* =========================================================
   FORM TYPE
========================================================= */

interface LedgerForm {
  entryNumber: string;
  date: string;
  description: string;
  debitAmount: string;
  creditAmount: string;
}

/* =========================================================
   EMPTY FORM
========================================================= */

const emptyForm: LedgerForm = {
  entryNumber: "",
  date: "",
  description: "",
  debitAmount: "",
  creditAmount: "",
};

/* =========================================================
   GENERAL LEDGER
========================================================= */

const GeneralLedger = () => {
  const dispatch =
    useDispatch<AppDispatch>();

  /* =======================================================
     REDUX STATE
  ======================================================= */

  const ledgers =
    useSelector(selectGeneralLedger);

  const loading =
    useSelector(selectFinanceLoading);

  const error =
    useSelector(selectFinanceError);

  /* =======================================================
     LOCAL STATE
  ======================================================= */

  const [search, setSearch] =
    useState("");

  const [page, setPage] =
    useState(0);

  const [rowsPerPage, setRowsPerPage] =
    useState(10);

  const [dialogOpen, setDialogOpen] =
    useState(false);

  const [
    deleteDialogOpen,
    setDeleteDialogOpen,
  ] = useState(false);

  const [
    editingEntry,
    setEditingEntry,
  ] =
    useState<GeneralLedgerType | null>(
      null
    );

  const [
    selectedEntry,
    setSelectedEntry,
  ] =
    useState<GeneralLedgerType | null>(
      null
    );

  const [form, setForm] =
    useState<LedgerForm>(
      emptyForm
    );

  const [formError, setFormError] =
    useState<string | null>(null);

  const [
    successMessage,
    setSuccessMessage,
  ] = useState<string | null>(
    null
  );

  /* =======================================================
     BUTTON REFS
     
     Used to safely restore focus after Dialog closes.
  ======================================================= */

  const addButtonRef =
    useRef<HTMLButtonElement | null>(
      null
    );

  const editButtonRef =
    useRef<HTMLButtonElement | null>(
      null
    );

  const deleteButtonRef =
    useRef<HTMLButtonElement | null>(
      null
    );

  /* =======================================================
     FETCH LEDGER ENTRIES
  ======================================================= */

  useEffect(() => {
    void dispatch(
      fetchGeneralLedger()
    );
  }, [dispatch]);

  /* =======================================================
     BLUR CURRENT FOCUS
     
     Prevents MUI aria-hidden warning when Dialog opens.
  ======================================================= */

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

  /* =======================================================
     SEARCH
  ======================================================= */

  const filteredEntries =
    useMemo(() => {
      const query =
        search
          .trim()
          .toLowerCase();

      if (!query) {
        return ledgers;
      }

      return ledgers.filter(
        (entry) => {
          const entryNumber =
            entry.entryNumber
              ?.toLowerCase() ??
            "";

          const description =
            entry.description
              ?.toLowerCase() ??
            "";

          return (
            entryNumber.includes(
              query
            ) ||
            description.includes(
              query
            )
          );
        }
      );
    }, [ledgers, search]);

  /* =======================================================
     PAGINATION
  ======================================================= */

  const paginatedEntries =
    useMemo(() => {
      const start =
        page * rowsPerPage;

      return filteredEntries.slice(
        start,
        start + rowsPerPage
      );
    }, [
      filteredEntries,
      page,
      rowsPerPage,
    ]);

  /* =======================================================
     ADD ENTRY
  ======================================================= */

  const handleAdd = () => {
    /*
     * Remove focus from the Add button
     * before MUI opens the Dialog.
     */
    blurActiveElement();

    setEditingEntry(null);

    setForm({
      ...emptyForm,
      date: new Date()
        .toISOString()
        .split("T")[0],
    });

    setFormError(null);

    setDialogOpen(true);
  };

  /* =======================================================
     EDIT ENTRY
  ======================================================= */

  const handleEdit = (
    entry: GeneralLedgerType
  ) => {
    /*
     * Remove focus from Edit button
     * before opening Dialog.
     */
    blurActiveElement();

    setEditingEntry(entry);

    setForm({
      entryNumber:
        entry.entryNumber ?? "",

      date: entry.date
        ? new Date(entry.date)
            .toISOString()
            .split("T")[0]
        : "",

      description:
        entry.description ?? "",

      debitAmount:
        String(
          entry.debitAmount ?? ""
        ),

      creditAmount:
        String(
          entry.creditAmount ?? ""
        ),
    });

    setFormError(null);

    setDialogOpen(true);
  };

  /* =======================================================
     CLOSE FORM
  ======================================================= */

  const handleCloseDialog = () => {
    if (loading) {
      return;
    }

    /*
     * Remove focus from any element inside
     * the Dialog before closing it.
     */
    blurActiveElement();

    setDialogOpen(false);

    setEditingEntry(null);

    setForm(emptyForm);

    setFormError(null);

    /*
     * Do not immediately focus the old button.
     *
     * MUI needs to finish removing the Dialog
     * and aria-hidden state first.
     */
    window.setTimeout(() => {
      addButtonRef.current?.focus();
    }, 0);
  };

  /* =======================================================
     FORM CHANGE
  ======================================================= */

  const handleFormChange = (
    field: keyof LedgerForm,
    value: string
  ) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  };

  /* =======================================================
     SUBMIT
  ======================================================= */

  const handleSubmit = async () => {
    setFormError(null);

    const entryNumber =
      form.entryNumber.trim();

    const date = form.date;

    const description =
      form.description.trim();

    const debitAmount =
      Number(form.debitAmount);

    const creditAmount =
      Number(form.creditAmount);

    /* =====================================================
       VALIDATION
    ===================================================== */

    if (!entryNumber) {
      setFormError(
        "Entry number is required."
      );
      return;
    }

    if (!date) {
      setFormError(
        "Date is required."
      );
      return;
    }

    if (
      !Number.isFinite(
        debitAmount
      ) ||
      debitAmount < 0
    ) {
      setFormError(
        "Debit amount must be zero or greater."
      );
      return;
    }

    if (
      !Number.isFinite(
        creditAmount
      ) ||
      creditAmount < 0
    ) {
      setFormError(
        "Credit amount must be zero or greater."
      );
      return;
    }

    if (
      debitAmount === 0 &&
      creditAmount === 0
    ) {
      setFormError(
        "Debit amount or Credit amount must be greater than zero."
      );
      return;
    }

    /* =====================================================
       PAYLOAD
    ===================================================== */

    const payload = {
      entryNumber,
      date,
      description:
        description || undefined,
      debitAmount,
      creditAmount,
    };

    /* =====================================================
       CREATE
    ===================================================== */

    if (!editingEntry) {
      try {
        await dispatch(
          createLedgerEntry(payload)
        ).unwrap();

        setSuccessMessage(
          "Ledger entry created successfully."
        );

        handleCloseDialog();
      } catch (submitError) {
        setFormError(
          typeof submitError ===
            "string"
            ? submitError
            : "Failed to create ledger entry."
        );
      }

      return;
    }

    /* =====================================================
       UPDATE
    ===================================================== */

    try {
      await dispatch(
        updateLedgerEntry({
          id: editingEntry._id,
          data: payload,
        })
      ).unwrap();

      setSuccessMessage(
        "Ledger entry updated successfully."
      );

      handleCloseDialog();
    } catch (submitError) {
      setFormError(
        typeof submitError ===
          "string"
          ? submitError
          : "Failed to update ledger entry."
      );
    }
  };

  /* =======================================================
     DELETE OPEN
  ======================================================= */

  const handleDeleteOpen = (
    entry: GeneralLedgerType
  ) => {
    /*
     * Remove focus from Delete button
     * before opening confirmation Dialog.
     */
    blurActiveElement();

    setSelectedEntry(entry);

    setDeleteDialogOpen(true);
  };

  /* =======================================================
     DELETE CLOSE
  ======================================================= */

  const handleDeleteClose = () => {
    if (loading) {
      return;
    }

    blurActiveElement();

    setSelectedEntry(null);

    setDeleteDialogOpen(false);

    /*
     * Restore focus after Dialog has closed.
     */
    window.setTimeout(() => {
      deleteButtonRef.current?.focus();
    }, 0);
  };

  /* =======================================================
     DELETE
  ======================================================= */

  const handleDelete = async () => {
    if (!selectedEntry) {
      return;
    }

    try {
      await dispatch(
        deleteLedgerEntry(
          selectedEntry._id
        )
      ).unwrap();

      setSuccessMessage(
        "Ledger entry deleted successfully."
      );

      /*
       * Close dialog without attempting
       * to restore focus while it is still
       * being removed.
       */
      blurActiveElement();

      setSelectedEntry(null);

      setDeleteDialogOpen(false);

      window.setTimeout(() => {
        deleteButtonRef.current?.focus();
      }, 0);

      if (
        paginatedEntries.length ===
          1 &&
        page > 0
      ) {
        setPage(
          (currentPage) =>
            currentPage - 1
        );
      }
    } catch (deleteError) {
      setFormError(
        typeof deleteError ===
          "string"
          ? deleteError
          : "Failed to delete ledger entry."
      );

      blurActiveElement();

      setSelectedEntry(null);

      setDeleteDialogOpen(false);

      window.setTimeout(() => {
        deleteButtonRef.current?.focus();
      }, 0);
    }
  };

  /* =======================================================
     DATE FORMAT
  ======================================================= */

  const formatDate = (
    value: string
  ) => {
    const date =
      new Date(value);

    if (
      Number.isNaN(
        date.getTime()
      )
    ) {
      return "-";
    }

    return date.toLocaleDateString(
      "en-IN",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }
    );
  };

  /* =======================================================
     CURRENCY FORMAT
  ======================================================= */

  const formatAmount = (
    value: number
  ) => {
    return new Intl.NumberFormat(
      "en-IN",
      {
        style: "currency",
        currency: "INR",
      }
    ).format(value);
  };

  /* =======================================================
     RENDER
  ======================================================= */

  return (
    <Box
      component="main"
      sx={{
        p: {
          xs: 2,
          md: 3,
        },
      }}
    >
      {/* =================================================
          HEADER
      ================================================= */}

      <Box
        sx={{
          display: "flex",
          flexDirection: {
            xs: "column",
            sm: "row",
          },
          justifyContent: {
            xs: "flex-start",
            sm: "space-between",
          },
          alignItems: {
            xs: "stretch",
            sm: "center",
          },
          gap: 2,
          mb: 3,
        }}
      >
        <Typography
          variant="h5"
          sx={{
            fontWeight: 700,
          }}
        >
          General Ledger
        </Typography>

        <Button
          ref={addButtonRef}
          variant="contained"
          startIcon={<Add />}
          onClick={handleAdd}
        >
          Add Entry
        </Button>
      </Box>

      <Typography
        variant="body2"
        color="text.secondary"
        sx={{ mb: 2 }}
      >
        View and manage all journal
        entries.
      </Typography>

      {/* =================================================
          API ERROR
      ================================================= */}

      {error && (
        <Alert
          severity="error"
          sx={{ mb: 2 }}
        >
          {error}
        </Alert>
      )}

      {/* =================================================
          TABLE CARD
      ================================================= */}

      <Card elevation={3}>
        <CardContent>
          {/* =================================================
              SEARCH
          ================================================= */}

          <TextField
            fullWidth
            placeholder="Search ledger entries..."
            value={search}
            onChange={(event) => {
              setSearch(
                event.target.value
              );

              setPage(0);
            }}
            sx={{ mb: 2 }}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <Search />
                  </InputAdornment>
                ),
              },
            }}
          />

          {/* =================================================
              TABLE
          ================================================= */}

          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>
                    Entry Number
                  </TableCell>

                  <TableCell>
                    Date
                  </TableCell>

                  <TableCell>
                    Description
                  </TableCell>

                  <TableCell align="right">
                    Debit Amount
                  </TableCell>

                  <TableCell align="right">
                    Credit Amount
                  </TableCell>

                  <TableCell align="center">
                    Actions
                  </TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {loading &&
                ledgers.length ===
                  0 ? (
                  <TableRow>
                    <TableCell
                      colSpan={6}
                      align="center"
                    >
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent:
                            "center",
                          py: 4,
                        }}
                      >
                        <CircularProgress />
                      </Box>
                    </TableCell>
                  </TableRow>
                ) : paginatedEntries.length ===
                  0 ? (
                  <TableRow>
                    <TableCell
                      colSpan={6}
                      align="center"
                    >
                      <Typography
                        color="text.secondary"
                        sx={{
                          py: 4,
                        }}
                      >
                        {search
                          ? "No matching entries found."
                          : "No ledger entries found."}
                      </Typography>
                    </TableCell>
                  </TableRow>
                ) : (
                  paginatedEntries.map(
                    (entry) => (
                      <TableRow
                        key={entry._id}
                        hover
                      >
                        <TableCell>
                          {
                            entry.entryNumber
                          }
                        </TableCell>

                        <TableCell>
                          {formatDate(
                            entry.date
                          )}
                        </TableCell>

                        <TableCell>
                          {entry.description ||
                            "-"}
                        </TableCell>

                        <TableCell align="right">
                          <Typography
                            component="span"
                            sx={{
                              fontWeight: 600,
                            }}
                          >
                            {formatAmount(
                              Number(
                                entry.debitAmount ??
                                  0
                              )
                            )}
                          </Typography>
                        </TableCell>

                        <TableCell align="right">
                          <Typography
                            component="span"
                            sx={{
                              fontWeight: 600,
                            }}
                          >
                            {formatAmount(
                              Number(
                                entry.creditAmount ??
                                  0
                              )
                            )}
                          </Typography>
                        </TableCell>

                        <TableCell align="center">
                          {/* =================================================
                              EDIT TOOLTIP
                              
                              IMPORTANT:
                              Tooltip cannot directly wrap a disabled
                              button. span is required.
                          ================================================= */}

                          <Tooltip title="Edit">
                            <span>
                              <IconButton
                                ref={
                                  editButtonRef
                                }
                                color="primary"
                                onClick={() =>
                                  handleEdit(
                                    entry
                                  )
                                }
                                disabled={
                                  loading
                                }
                              >
                                <Edit />
                              </IconButton>
                            </span>
                          </Tooltip>

                          {/* =================================================
                              DELETE TOOLTIP
                          ================================================= */}

                          <Tooltip title="Delete">
                            <span>
                              <IconButton
                                ref={
                                  deleteButtonRef
                                }
                                color="error"
                                onClick={() =>
                                  handleDeleteOpen(
                                    entry
                                  )
                                }
                                disabled={
                                  loading
                                }
                              >
                                <Delete />
                              </IconButton>
                            </span>
                          </Tooltip>
                        </TableCell>
                      </TableRow>
                    )
                  )
                )}
              </TableBody>
            </Table>
          </TableContainer>

          {/* =================================================
              PAGINATION
          ================================================= */}

          <TablePagination
            component="div"
            count={
              filteredEntries.length
            }
            page={page}
            rowsPerPage={
              rowsPerPage
            }
            onPageChange={(
              _event,
              newPage
            ) => {
              setPage(newPage);
            }}
            onRowsPerPageChange={(
              event
            ) => {
              setRowsPerPage(
                Number(
                  event.target.value
                )
              );

              setPage(0);
            }}
            rowsPerPageOptions={[
              5,
              10,
              25,
              50,
            ]}
          />
        </CardContent>
      </Card>

      {/* =================================================
          ADD / EDIT DIALOG
          
          disableRestoreFocus prevents MUI from attempting
          to restore focus to a button that is currently
          inside the aria-hidden root during the transition.
      ================================================= */}

      <Dialog
        open={dialogOpen}
        onClose={
          handleCloseDialog
        }
        disableRestoreFocus
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>
          {editingEntry
            ? "Edit Ledger Entry"
            : "Add Ledger Entry"}
        </DialogTitle>

        <DialogContent>
          <Box
            sx={{
              mt: 1,
              display: "flex",
              flexDirection:
                "column",
              gap: 2,
            }}
          >
            {/* =================================================
                FORM ERROR
            ================================================= */}

            {formError && (
              <Alert severity="error">
                {formError}
              </Alert>
            )}

            {/* =================================================
                ENTRY NUMBER
            ================================================= */}

            <TextField
              label="Entry Number"
              required
              fullWidth
              value={
                form.entryNumber
              }
              onChange={(event) =>
                handleFormChange(
                  "entryNumber",
                  event.target.value
                )
              }
            />

            {/* =================================================
                DATE
            ================================================= */}

            <TextField
              label="Date"
              type="date"
              required
              fullWidth
              value={form.date}
              onChange={(event) =>
                handleFormChange(
                  "date",
                  event.target.value
                )
              }
              slotProps={{
                inputLabel: {
                  shrink: true,
                },
              }}
            />

            {/* =================================================
                DESCRIPTION
            ================================================= */}

            <TextField
              label="Description"
              fullWidth
              multiline
              rows={3}
              value={
                form.description
              }
              onChange={(event) =>
                handleFormChange(
                  "description",
                  event.target.value
                )
              }
            />

            {/* =================================================
                DEBIT AMOUNT
            ================================================= */}

            <TextField
              label="Debit Amount"
              type="number"
              required
              fullWidth
              value={
                form.debitAmount
              }
              onChange={(event) =>
                handleFormChange(
                  "debitAmount",
                  event.target.value
                )
              }
              placeholder="100000"
              helperText="Enter debit amount"
              slotProps={{
                htmlInput: {
                  min: 0,
                  step: "0.01",
                },
              }}
            />

            {/* =================================================
                CREDIT AMOUNT
            ================================================= */}

            <TextField
              label="Credit Amount"
              type="number"
              required
              fullWidth
              value={
                form.creditAmount
              }
              onChange={(event) =>
                handleFormChange(
                  "creditAmount",
                  event.target.value
                )
              }
              placeholder="100000"
              helperText="Enter credit amount"
              slotProps={{
                htmlInput: {
                  min: 0,
                  step: "0.01",
                },
              }}
            />
          </Box>
        </DialogContent>

        <DialogActions>
          <Button
            onClick={
              handleCloseDialog
            }
            disabled={loading}
          >
            Cancel
          </Button>

          <Button
            variant="contained"
            onClick={
              handleSubmit
            }
            disabled={loading}
          >
            {loading ? (
              <CircularProgress
                size={22}
                color="inherit"
              />
            ) : editingEntry ? (
              "Update"
            ) : (
              "Save"
            )}
          </Button>
        </DialogActions>
      </Dialog>

      {/* =================================================
          DELETE CONFIRMATION
      ================================================= */}

      <Dialog
        open={deleteDialogOpen}
        onClose={
          handleDeleteClose
        }
        disableRestoreFocus
        fullWidth
        maxWidth="xs"
      >
        <DialogTitle>
          Delete Ledger Entry
        </DialogTitle>

        <DialogContent>
          <Typography>
            Are you sure you want
            to delete{" "}
            <strong>
              {
                selectedEntry?.entryNumber
              }
            </strong>
            ?
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mt: 1 }}
          >
            This action cannot
            be undone.
          </Typography>
        </DialogContent>

        <DialogActions>
          <Button
            onClick={
              handleDeleteClose
            }
            disabled={loading}
          >
            Cancel
          </Button>

          <Button
            color="error"
            variant="contained"
            onClick={
              handleDelete
            }
            disabled={loading}
          >
            {loading ? (
              <CircularProgress
                size={22}
                color="inherit"
              />
            ) : (
              "Delete"
            )}
          </Button>
        </DialogActions>
      </Dialog>

      {/* =================================================
          SUCCESS MESSAGE
      ================================================= */}

      <Snackbar
        open={Boolean(
          successMessage
        )}
        autoHideDuration={3000}
        onClose={() =>
          setSuccessMessage(
            null
          )
        }
      >
        <Alert
          severity="success"
          variant="filled"
          onClose={() =>
            setSuccessMessage(
              null
            )
          }
        >
          {successMessage}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default GeneralLedger;