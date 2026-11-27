import eventEmitter from "./eventEmitter";

eventEmitter.on(
  "purchase.approved",
  async (purchase) => {
    console.log(
      `Purchase Approved: ${purchase.poNumber}`
    );
  }
);

eventEmitter.on(
  "inventory.updated",
  async (inventory) => {
    console.log(
      `Inventory Updated: ${inventory._id}`
    );
  }
);