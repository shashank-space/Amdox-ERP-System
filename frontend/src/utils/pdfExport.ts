import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export interface PdfColumn {
  header: string;
  dataKey: string;
}

export const exportToPdf = <T extends Record<string, unknown>>(
  title: string,
  columns: PdfColumn[],
  data: T[],
  fileName: string
): void => {
  const doc = new jsPDF();

  doc.setFontSize(18);
  doc.text(title, 14, 20);

  const head = [columns.map((col) => col.header)];

  const body = data.map((row) =>
    columns.map((col) => String(row[col.dataKey] ?? ""))
  );

  autoTable(doc, {
    startY: 30,
    head,
    body,
    styles: {
      fontSize: 10,
    },
    headStyles: {
      fillColor: [41, 128, 185],
      textColor: 255,
    },
  });

  doc.save(`${fileName}.pdf`);
};
/**
 * Export simple text PDF.
 */
export const exportTextPdf = (
  title: string,
  content: string,
  fileName: string
): void => {
  const doc = new jsPDF();

  doc.setFontSize(18);
  doc.text(title, 20, 20);

  doc.setFontSize(12);

  const lines = doc.splitTextToSize(content, 170);

  doc.text(lines, 20, 35);

  doc.save(`${fileName}.pdf`);
};

/**
 * Create PDF instance.
 */
export const createPdf = (): jsPDF => {
  return new jsPDF();
};

/**
 * Save PDF.
 */
export const savePdf = (
  doc: jsPDF,
  fileName: string
): void => {
  doc.save(`${fileName}.pdf`);
};