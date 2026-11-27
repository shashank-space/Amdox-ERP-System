import eventEmitter from "./eventEmitter";

eventEmitter.on(
  "notification.send",
  async (notification) => {
    console.log(
      `Notification Sent`
    );
  }
);

eventEmitter.on(
  "email.send",
  async (email) => {
    console.log(
      `Email Sent To ${email.to}`
    );
  }
);