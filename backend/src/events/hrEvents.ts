import eventEmitter from "./eventEmitter";

eventEmitter.on(
  "employee.created",
  async (employee) => {
    console.log(
      `Employee Created: ${employee.firstName}`
    );
  }
);

eventEmitter.on(
  "employee.updated",
  async (employee) => {
    console.log(
      `Employee Updated: ${employee.firstName}`
    );
  }
);

eventEmitter.on(
  "payroll.generated",
  async (payroll) => {
    console.log(
      `Payroll Generated: ${payroll._id}`
    );
  }
);