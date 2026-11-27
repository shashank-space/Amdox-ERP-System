import eventEmitter from "./eventEmitter";

eventEmitter.on(
  "user.login",
  async (user) => {
    console.log(
      `${user.email} logged in`
    );
  }
);

eventEmitter.on(
  "user.registered",
  async (user) => {
    console.log(
      `${user.email} registered`
    );
  }
);