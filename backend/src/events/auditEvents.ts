import eventEmitter from "./eventEmitter";

eventEmitter.on(
  "audit.log",
  async (data) => {
    console.log(
      `AUDIT => ${data.action}`
    );
  }
);