import mongoose from "mongoose";

import { seedRoles }
  from "./seedRoles";

import { seedUsers }
  from "./seedUsers";

import { seedFinanceData }
  from "./seedFinanceData";

import { seedMasterData }
  from "./seedMasterData";

const runSeeds =
  async () => {
    await mongoose.connect(
      process.env.MONGO_URI!
    );

    await seedRoles();

    await seedUsers();

    await seedFinanceData();

    await seedMasterData();

    console.log(
      "Seeding Complete"
    );

    process.exit(0);
  };

runSeeds();