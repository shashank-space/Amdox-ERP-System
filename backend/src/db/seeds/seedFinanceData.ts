import Invoice from "../../models/finance/Invoice";

export const seedFinanceData =
  async () => {
    const count =
      await Invoice.countDocuments();

    if (count > 0) return;

    await Invoice.create({
      invoiceNumber:
        "INV-001",

      customerName:
        "Demo Customer",

      totalAmount: 10000,

      status: "DRAFT",
    });

    console.log(
      "Finance data seeded"
    );
  };