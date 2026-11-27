import Role from "../../models/settings/Role";

export const seedRoles = async () => {
  const roles = [
    { name: "SUPER_ADMIN" },
    { name: "HR_ADMIN" },
    { name: "FINANCE_ADMIN" },
    { name: "SUPPLY_ADMIN" },
    { name: "PROJECT_MANAGER" },
    { name: "EMPLOYEE" },
  ];

  for (const role of roles) {
    const exists =
      await Role.findOne({
        name: role.name,
      });

    if (!exists) {
      await Role.create(role);
    }
  }

  console.log(
    "Roles seeded successfully"
  );
};