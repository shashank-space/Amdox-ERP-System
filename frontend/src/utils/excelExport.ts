import * as XLSX from "xlsx";

/**
 * Export data to Excel.
 */
export const exportToExcel = <T extends Record<string, unknown>>(
  data: T[],
  fileName: string,
  sheetName: string = "Sheet1"
): void => {
  const worksheet = XLSX.utils.json_to_sheet(data);

  const workbook = XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(
    workbook,
    worksheet,
    sheetName
  );

  XLSX.writeFile(workbook, `${fileName}.xlsx`);
};

/**
 * Convert JSON to worksheet.
 */
export const jsonToWorksheet = <
  T extends Record<string, unknown>
>(
  data: T[]
): XLSX.WorkSheet => {
  return XLSX.utils.json_to_sheet(data);
};

/**
 * Create workbook.
 */
export const createWorkbook = (): XLSX.WorkBook => {
  return XLSX.utils.book_new();
};

/**
 * Append worksheet to workbook.
 */
export const appendWorksheet = (
  workbook: XLSX.WorkBook,
  worksheet: XLSX.WorkSheet,
  sheetName: string
): void => {
  XLSX.utils.book_append_sheet(
    workbook,
    worksheet,
    sheetName
  );
};

/**
 * Download workbook.
 */
export const downloadWorkbook = (
  workbook: XLSX.WorkBook,
  fileName: string
): void => {
  XLSX.writeFile(workbook, `${fileName}.xlsx`);
};