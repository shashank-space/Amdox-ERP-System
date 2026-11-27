import Employee from "../../models/hr/Employee";

export const seedMasterData =
  async () => {
    const count =
      await Employee.countDocuments();

    if (count > 0) return;

    await Employee.create({
      employeeCode:
        "EMP001",

      firstName: "John",

      lastName: "Doe",

      email:
        "john@amdox.com",

      joiningDate:
        new Date(),

      basicSalary: 50000,
    });

    console.log(
      "Master data seeded"
    );
  };