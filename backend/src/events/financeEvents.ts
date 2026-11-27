import eventEmitter from "./eventEmitter";

eventEmitter.on(
  "invoice.created",
  async (invoice) => {
    console.log(
      `Invoice Created: ${invoice.invoiceNumber}`
    );
  }
);

eventEmitter.on(
  "invoice.paid",
  async (invoice) => {
    console.log(
      `Invoice Paid: ${invoice.invoiceNumber}`
    );
  }
);

eventEmitter.on(
  "payment.received",
  async (payment) => {
    console.log(
      `Payment Received: ${payment._id}`
    );
  }
);