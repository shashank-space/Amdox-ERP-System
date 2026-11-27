import mongoose, {
  Types,
} from "mongoose";

import Report, {
  ReportStatus,
} from "../../models/dashboard/Report";

/* =========================================================
   TYPES
========================================================= */

interface GenerateReportInput {
  reportType: string;
  fromDate: string;
  toDate: string;
  tenantId: string;
  generatedBy: string;
  description?: string;
}

interface UpdateReportInput {
  name?: string;
  description?: string;
  reportType?: string;
  fromDate?: string;
  toDate?: string;
}

type ReportRow = Record<
  string,
  unknown
>;

interface ReportSummary {
  totalRecords: number;
  activeRecords: number;
  inactiveRecords: number;
  newRecords: number;

  totalEmployees?: number;
  activeEmployees?: number;
  inactiveEmployees?: number;
  newEmployees?: number;
}

interface GeneratedContent {
  title: string;
  description: string;

  period: {
    fromDate: string;
    toDate: string;
  };

  summary: ReportSummary;

  columns: string[];

  columnKeys: string[];

  rows: ReportRow[];

  finance?: ReportRow[];

  employees?: ReportRow[];

  projects?: ReportRow[];

  inventory?: ReportRow[];
}

/* =========================================================
   HELPERS
========================================================= */

const normalize = (
  value: string
): string =>
  String(value)
    .trim()
    .toLowerCase();

const getObjectId = (
  value: string,
  fieldName: string
): Types.ObjectId => {
  if (
    !mongoose.Types.ObjectId.isValid(
      value
    )
  ) {
    throw new Error(
      `Invalid ${fieldName}`
    );
  }

  return new mongoose.Types.ObjectId(
    value
  );
};

const getString = (
  row: ReportRow,
  fields: string[]
): string => {
  for (const field of fields) {
    const value = row[field];

    if (
      value !== undefined &&
      value !== null &&
      String(value).trim() !== ""
    ) {
      return String(value);
    }
  }

  return "";
};

const getNumber = (
  row: ReportRow,
  fields: string[]
): number => {
  for (const field of fields) {
    const value = row[field];

    if (
      typeof value === "number" &&
      Number.isFinite(value)
    ) {
      return value;
    }

    if (
      typeof value === "string" &&
      value.trim() !== ""
    ) {
      const number =
        Number(value);

      if (
        Number.isFinite(number)
      ) {
        return number;
      }
    }
  }

  return 0;
};

const formatDate = (
  value: unknown
): string => {
  if (!value) {
    return "";
  }

  const date =
    new Date(String(value));

  if (
    Number.isNaN(
      date.getTime()
    )
  ) {
    return "";
  }

  return date
    .toISOString()
    .split("T")[0];
};

/* =========================================================
   COLLECTION
========================================================= */

const findCollection = async (
  reportType: string
) => {
  const db =
    mongoose.connection.db;

  if (!db) {
    throw new Error(
      "MongoDB connection is not ready"
    );
  }

  const collections =
    await db
      .listCollections()
      .toArray();

  const names =
    collections.map(
      (item) => item.name
    );

  const type =
    normalize(reportType);

  let candidates: string[] = [];

  switch (type) {
    case "finance":
      candidates = [
        "journalentries",
        "journalEntries",
        "journalentry",
        "journal_entries",

        "ledgerentries",
        "ledgerEntries",
        "ledgerentry",
        "ledgers",
        "ledger",

        "transactions",
        "transaction",
      ];
      break;

    case "hr":
      candidates = [
        "employees",
        "employee",
        "staff",
      ];
      break;

    case "projects":
      candidates = [
        "projects",
        "project",
      ];
      break;

    case "inventory":
      candidates = [
        "inventories",
        "inventory",
        "products",
        "product",
        "stocks",
        "stock",
      ];
      break;

    default:
      candidates = [
        type,
        `${type}s`,
      ];
  }

  const exact =
    names.find(
      (name) =>
        candidates.some(
          (candidate) =>
            normalize(candidate) ===
            normalize(name)
        )
    );

  if (exact) {
    return db.collection(
      exact
    );
  }

  const fuzzy =
    names.find(
      (name) =>
        normalize(name).includes(
          type
        )
    );

  if (fuzzy) {
    return db.collection(
      fuzzy
    );
  }

  throw new Error(
    `No MongoDB collection found for report module "${reportType}"`
  );
};

/* =========================================================
   DATE
========================================================= */

const getDateValue = (
  row: ReportRow,
  reportType: string
): Date | null => {
  const type =
    normalize(reportType);

  let fields: string[];

  switch (type) {
    case "finance":
      fields = [
        "date",
        "transactionDate",
        "entryDate",
        "createdAt",
      ];
      break;

    case "hr":
      fields = [
        "joiningDate",
        "createdAt",
        "date",
      ];
      break;

    case "projects":
      fields = [
        "startDate",
        "projectStartDate",
        "createdAt",
        "date",
      ];
      break;

    case "inventory":
      fields = [
        "date",
        "stockDate",
        "purchaseDate",
        "createdAt",
        "updatedAt",
      ];
      break;

    default:
      fields = [
        "createdAt",
        "date",
      ];
  }

  for (const field of fields) {
    const value =
      row[field];

    if (!value) {
      continue;
    }

    const date =
      new Date(String(value));

    if (
      !Number.isNaN(
        date.getTime()
      )
    ) {
      return date;
    }
  }

  return null;
};

/* =========================================================
   STATUS
========================================================= */

const getStatus = (
  row: ReportRow
): string => {
  if (
    typeof row.status ===
      "string" &&
    row.status.trim()
  ) {
    return row.status
      .trim()
      .toUpperCase();
  }

  if (
    typeof row.isActive ===
    "boolean"
  ) {
    return row.isActive
      ? "ACTIVE"
      : "INACTIVE";
  }

  /*
   * JournalEntry currently has
   * no status field.
   *
   * Therefore every journal
   * entry is considered POSTED.
   */
  return "POSTED";
};

const isActiveStatus = (
  status: string
): boolean => {
  return [
    "active",
    "completed",
    "open",
    "pending",
    "posted",
    "in_progress",
    "in progress",
    "ongoing",
  ].includes(
    normalize(status)
  );
};

const isInactiveStatus = (
  status: string
): boolean => {
  return [
    "inactive",
    "terminated",
    "cancelled",
    "canceled",
    "closed",
    "rejected",
  ].includes(
    normalize(status)
  );
};

/* =========================================================
   FINANCE FORMAT
========================================================= */

const formatFinanceRow = (
  row: ReportRow
): ReportRow => {
  const debitAmount =
    getNumber(row, [
      "debitAmount",
      "debit",
    ]);

  const creditAmount =
    getNumber(row, [
      "creditAmount",
      "credit",
    ]);

  return {
    entryNumber:
      getString(row, [
        "entryNumber",
        "entryNo",
        "transactionNumber",
        "transactionId",
        "reference",
      ]),

    date:
      formatDate(
        row.date ??
          row.transactionDate ??
          row.entryDate ??
          row.createdAt
      ),

    description:
      getString(row, [
        "description",
        "narration",
        "remarks",
      ]),

    debitAmount,

    creditAmount,

    totalAmount:
      debitAmount +
      creditAmount,

    status:
      getStatus(row),
  };
};

/* =========================================================
   HR FORMAT
========================================================= */

const formatHrRow = (
  row: ReportRow
): ReportRow => {
  const firstName =
    getString(row, [
      "firstName",
    ]);

  const lastName =
    getString(row, [
      "lastName",
    ]);

  const name =
    getString(row, [
      "name",
      "fullName",
      "employeeName",
    ]) ||
    `${firstName} ${lastName}`.trim();

  return {
    employeeCode:
      getString(row, [
        "employeeCode",
        "employeeId",
        "empId",
        "code",
      ]),

    name,

    email:
      getString(row, [
        "email",
        "workEmail",
      ]),

    department:
      getString(row, [
        "department",
        "departmentName",
      ]),

    designation:
      getString(row, [
        "designation",
        "jobTitle",
        "position",
        "role",
      ]),

    joiningDate:
      formatDate(
        row.joiningDate ??
          row.date ??
          row.createdAt
      ),

    salary:
      getNumber(row, [
        "salary",
        "basicSalary",
        "annualSalary",
      ]),

    status:
      getStatus(row),
  };
};

/* =========================================================
   PROJECT FORMAT
========================================================= */

const formatProjectRow = (
  row: ReportRow
): ReportRow => {
  return {
    projectCode:
      getString(row, [
        "projectCode",
        "projectId",
        "code",
      ]),

    name:
      getString(row, [
        "name",
        "projectName",
        "title",
      ]),

    description:
      getString(row, [
        "description",
        "summary",
      ]),

    manager:
      getString(row, [
        "manager",
        "managerName",
        "projectManager",
      ]),

    startDate:
      formatDate(
        row.startDate ??
          row.projectStartDate ??
          row.createdAt
      ),

    endDate:
      formatDate(
        row.endDate ??
          row.projectEndDate
      ),

    budget:
      getNumber(row, [
        "budget",
        "projectBudget",
        "estimatedBudget",
      ]),

    status:
      getStatus(row),
  };
};

/* =========================================================
   INVENTORY FORMAT
========================================================= */

const formatInventoryRow = (
  row: ReportRow
): ReportRow => {
  const quantity =
    getNumber(row, [
      "quantity",
      "stock",
      "stockQuantity",
    ]);

  const unitPrice =
    getNumber(row, [
      "unitPrice",
      "price",
      "cost",
      "purchasePrice",
    ]);

  const totalValue =
    getNumber(row, [
      "totalValue",
      "stockValue",
    ]) ||
    quantity * unitPrice;

  return {
    itemCode:
      getString(row, [
        "itemCode",
        "sku",
        "productCode",
        "code",
      ]),

    name:
      getString(row, [
        "name",
        "itemName",
        "productName",
        "title",
      ]),

    category:
      getString(row, [
        "category",
        "categoryName",
      ]),

    quantity,

    unitPrice,

    totalValue,

    status:
      getStatus(row),
  };
};

/* =========================================================
   FORMAT ROW
========================================================= */

const formatRow = (
  row: ReportRow,
  reportType: string
): ReportRow => {
  switch (
    normalize(reportType)
  ) {
    case "finance":
      return formatFinanceRow(
        row
      );

    case "hr":
      return formatHrRow(row);

    case "projects":
      return formatProjectRow(
        row
      );

    case "inventory":
      return formatInventoryRow(
        row
      );

    default:
      return row;
  }
};

/* =========================================================
   COLUMNS
========================================================= */

const getColumnKeys = (
  reportType: string
): string[] => {
  switch (
    normalize(reportType)
  ) {
    case "finance":
      return [
        "entryNumber",
        "date",
        "description",
        "debitAmount",
        "creditAmount",
        "totalAmount",
      ];

    case "hr":
      return [
        "employeeCode",
        "name",
        "email",
        "department",
        "designation",
        "joiningDate",
        "salary",
        "status",
      ];

    case "projects":
      return [
        "projectCode",
        "name",
        "description",
        "manager",
        "startDate",
        "endDate",
        "budget",
        "status",
      ];

    case "inventory":
      return [
        "itemCode",
        "name",
        "category",
        "quantity",
        "unitPrice",
        "totalValue",
        "status",
      ];

    default:
      return [
        "name",
        "description",
        "status",
        "createdAt",
      ];
  }
};

const getColumns = (
  reportType: string
): string[] => {
  switch (
    normalize(reportType)
  ) {
    case "finance":
      return [
        "Entry Number",
        "Date",
        "Description",
        "Debit Amount",
        "Credit Amount",
        "Total Amount",
      ];

    case "hr":
      return [
        "Employee Code",
        "Name",
        "Email",
        "Department",
        "Designation",
        "Joining Date",
        "Salary",
        "Status",
      ];

    case "projects":
      return [
        "Project Code",
        "Name",
        "Description",
        "Manager",
        "Start Date",
        "End Date",
        "Budget",
        "Status",
      ];

    case "inventory":
      return [
        "Item Code",
        "Name",
        "Category",
        "Quantity",
        "Unit Price",
        "Total Value",
        "Status",
      ];

    default:
      return [
        "Name",
        "Description",
        "Status",
        "Created At",
      ];
  }
};

/* =========================================================
   FILTER
========================================================= */

const filterRowsByPeriod = (
  rows: ReportRow[],
  reportType: string,
  start: Date,
  end: Date
): ReportRow[] => {
  return rows.filter(
    (row) => {
      const rowDate =
        getDateValue(
          row,
          reportType
        );

      /*
       * If no valid date exists,
       * don't remove the record.
       */
      if (!rowDate) {
        return true;
      }

      /*
       * HR
       */
      if (
        normalize(reportType) ===
        "hr"
      ) {
        return (
          rowDate <= end
        );
      }

      /*
       * Finance
       */
      return (
        rowDate >= start &&
        rowDate <= end
      );
    }
  );
};

/* =========================================================
   SUMMARY
========================================================= */

const buildSummary = (
  rows: ReportRow[],
  reportType: string,
  start: Date
): ReportSummary => {
  let activeRecords = 0;

  let inactiveRecords = 0;

  let newRecords = 0;

  for (const row of rows) {
    const status =
      getStatus(row);

    if (
      isActiveStatus(status)
    ) {
      activeRecords++;
    }

    if (
      isInactiveStatus(status)
    ) {
      inactiveRecords++;
    }

    const rowDate =
      getDateValue(
        row,
        reportType
      );

    if (
      rowDate &&
      rowDate >= start
    ) {
      newRecords++;
    }
  }

  return {
    totalRecords:
      rows.length,

    activeRecords,

    inactiveRecords,

    newRecords,

    ...(normalize(
      reportType
    ) === "hr"
      ? {
          totalEmployees:
            rows.length,

          activeEmployees:
            activeRecords,

          inactiveEmployees:
            inactiveRecords,

          newEmployees:
            newRecords,
        }
      : {}),
  };
};

/* =========================================================
   BUILD REPORT CONTENT
========================================================= */

const buildReportContent =
  async (
    reportType: string,
    fromDate: string,
    toDate: string,
    description:
      | string
      | undefined,
    tenantId: string
  ): Promise<GeneratedContent> => {
    const start =
      new Date(
        `${fromDate}T00:00:00.000Z`
      );

    const end =
      new Date(
        `${toDate}T23:59:59.999Z`
      );

    if (
      Number.isNaN(
        start.getTime()
      ) ||
      Number.isNaN(
        end.getTime()
      )
    ) {
      throw new Error(
        "Invalid report date range"
      );
    }

    if (start > end) {
      throw new Error(
        "From date cannot be later than To date"
      );
    }

    const collection =
      await findCollection(
        reportType
      );

    const tenantObjectId =
      getObjectId(
        tenantId,
        "tenantId"
      );

    /*
     * IMPORTANT:
     *
     * JournalEntry must contain
     * the same tenantId as the
     * logged-in user.
     */
    const rawRows =
      (await collection
        .find({
          $or: [
            {
              tenantId:
                tenantObjectId,
            },
            {
              tenantId:
                tenantObjectId.toString(),
            },
          ],
        })
        .limit(5000)
        .toArray()) as unknown as ReportRow[];

    console.log(
      `[REPORT] ${reportType} collection: ${collection.collectionName}`
    );

    console.log(
      `[REPORT] Tenant: ${tenantId}`
    );

    console.log(
      `[REPORT] Raw rows found: ${rawRows.length}`
    );

    const filteredRows =
      filterRowsByPeriod(
        rawRows,
        reportType,
        start,
        end
      );

    console.log(
      `[REPORT] Rows after date filter: ${filteredRows.length}`
    );

    const rows =
      filteredRows.map(
        (row) =>
          formatRow(
            row,
            reportType
          )
      );

    const summary =
      buildSummary(
        filteredRows,
        reportType,
        start
      );

    console.log(
      "[REPORT] Summary:",
      summary
    );

    const type =
      normalize(reportType);

    const content: GeneratedContent =
      {
        title:
          type === "finance"
            ? "Finance Report"
            : type === "hr"
              ? "HR Report"
              : type === "projects"
                ? "Projects Report"
                : type ===
                    "inventory"
                  ? "Inventory Report"
                  : `${reportType} Report`,

        description:
          description?.trim() ||
          (type ===
          "finance"
            ? "Financial transactions and ledger report"
            : "Generated ERP report"),

        period: {
          fromDate,
          toDate,
        },

        summary,

        columns:
          getColumns(
            reportType
          ),

        columnKeys:
          getColumnKeys(
            reportType
          ),

        rows,
      };

    if (type === "finance") {
      content.finance =
        rows;
    }

    if (type === "hr") {
      content.employees =
        rows;
    }

    if (type === "projects") {
      content.projects =
        rows;
    }

    if (type === "inventory") {
      content.inventory =
        rows;
    }

    return content;
  };

/* =========================================================
   CREATE
========================================================= */

const createReport = async (
  input: GenerateReportInput
) => {
  const tenantId =
    getObjectId(
      input.tenantId,
      "tenantId"
    );

  const generatedBy =
    getObjectId(
      input.generatedBy,
      "generatedBy"
    );

  return Report.create({
    tenantId,

    name:
      `${input.reportType} Report`,

    description:
      input.description ?? "",

    reportType:
      normalize(
        input.reportType
      ),

    generatedBy,

    status:
      ReportStatus.PENDING,

    parameters: {
      fromDate:
        input.fromDate,

      toDate:
        input.toDate,
    },

    content: {},
  });
};

/* =========================================================
   GENERATE
========================================================= */

const generateReport = async (
  input: GenerateReportInput
) => {
  const tenantId =
    getObjectId(
      input.tenantId,
      "tenantId"
    );

  const generatedBy =
    getObjectId(
      input.generatedBy,
      "generatedBy"
    );

  /*
   * Build the real data FIRST.
   */
  const content =
    await buildReportContent(
      input.reportType,
      input.fromDate,
      input.toDate,
      input.description,
      input.tenantId
    );

  /*
   * Create report with content
   * already included.
   */
  const report =
    await Report.create({
      tenantId,

      name:
        content.title,

      description:
        content.description,

      reportType:
        normalize(
          input.reportType
        ),

      generatedBy,

      status:
        ReportStatus.COMPLETED,

      parameters: {
        fromDate:
          input.fromDate,

        toDate:
          input.toDate,
      },

      content,

      generatedAt:
        new Date(),
    });

  /*
   * IMPORTANT:
   *
   * Return a plain object.
   * This guarantees the generated
   * content is sent to React.
   */
  return report.toObject();
};

/* =========================================================
   GET ONE
========================================================= */

const getReportById = async (
  id: string,
  tenantId: string
) => {
  const reportId =
    getObjectId(
      id,
      "report id"
    );

  const tenantObjectId =
    getObjectId(
      tenantId,
      "tenantId"
    );

  const report =
    await Report.findOne({
      _id: reportId,

      tenantId:
        tenantObjectId,
    }).lean();

  if (!report) {
    throw new Error(
      "Report not found"
    );
  }

  /*
   * Regenerate the actual
   * report data when reading it.
   */
  const content =
    await buildReportContent(
      report.reportType,
      report.parameters.fromDate,
      report.parameters.toDate,
      report.description,
      tenantId
    );

  return {
    ...report,
    content,
  };
};

/* =========================================================
   GET ALL
========================================================= */

const getTenantReports =
  async (
    tenantId: string
  ) => {
    const tenantObjectId =
      getObjectId(
        tenantId,
        "tenantId"
      );

    const reports =
      await Report.find({
        tenantId:
          tenantObjectId,
      })
        .sort({
          createdAt: -1,
        })
        .lean();

    /*
     * Rebuild content for every
     * saved report.
     *
     * This means old reports with
     * empty content will also work.
     */
    const reportsWithContent =
      await Promise.all(
        reports.map(
          async (report) => {
            try {
              const content =
                await buildReportContent(
                  report.reportType,
                  report.parameters
                    .fromDate,
                  report.parameters
                    .toDate,
                  report.description,
                  tenantId
                );

              return {
                ...report,
                content,
              };
            } catch (error) {
              console.error(
                `Failed to rebuild report ${report._id}:`,
                error
              );

              return report;
            }
          }
        )
      );

    return reportsWithContent;
  };

/* =========================================================
   UPDATE
========================================================= */

const updateReport = async (
  id: string,
  updates: UpdateReportInput,
  tenantId: string
) => {
  const reportId =
    getObjectId(
      id,
      "report id"
    );

  const tenantObjectId =
    getObjectId(
      tenantId,
      "tenantId"
    );

  const report =
    await Report.findOne({
      _id: reportId,

      tenantId:
        tenantObjectId,
    });

  if (!report) {
    throw new Error(
      "Report not found"
    );
  }

  const reportType =
    normalize(
      updates.reportType ??
        report.reportType
    );

  const fromDate =
    updates.fromDate ??
    report.parameters
      .fromDate;

  const toDate =
    updates.toDate ??
    report.parameters
      .toDate;

  const description =
    updates.description ??
    report.description ??
    "";

  const content =
    await buildReportContent(
      reportType,
      fromDate,
      toDate,
      description,
      tenantId
    );

  report.name =
    updates.name?.trim() ||
    content.title;

  report.description =
    description;

  report.reportType =
    reportType;

  report.parameters = {
    fromDate,
    toDate,
  };

  report.content =
    content;

  report.status =
    ReportStatus.COMPLETED;

  report.generatedAt =
    new Date();

  await report.save();

  return report.toObject();
};

/* =========================================================
   DELETE
========================================================= */

const deleteReport = async (
  id: string,
  tenantId: string
) => {
  const reportId =
    getObjectId(
      id,
      "report id"
    );

  const tenantObjectId =
    getObjectId(
      tenantId,
      "tenantId"
    );

  const result =
    await Report.deleteOne({
      _id: reportId,

      tenantId:
        tenantObjectId,
    });

  if (
    result.deletedCount ===
    0
  ) {
    throw new Error(
      "Report not found"
    );
  }

  return {
    success: true,

    message:
      "Report deleted successfully",
  };
};

/* =========================================================
   EXPORT
========================================================= */

export default {
  createReport,
  generateReport,
  getReportById,
  getTenantReports,
  updateReport,
  deleteReport,
};