import bcrypt from "bcryptjs";

import User from "../../models/User";
import Tenant from "../../models/Tenant";

export const seedUsers = async (): Promise<void> => {
  try {
    // ==================================================
    // FIND OR CREATE AMDox TENANT
    // ==================================================
    let tenant = await Tenant.findOne({
      companyCode: "AMDOX",
    });

    if (!tenant) {
      tenant = await Tenant.create({
        companyName: "Amdox",
        companyCode: "AMDOX",
        status: "active",
      });

      console.log(
        "✅ Amdox tenant created:",
        tenant._id.toString()
      );
    } else {
      console.log(
        "✅ Amdox tenant found:",
        tenant._id.toString()
      );
    }

    // ==================================================
    // FIND CURRENT USER
    // ==================================================
    let user = await User.findOne({
      email: "shashanksp02@gmail.com",
    });

    // ==================================================
    // UPDATE EXISTING USER
    // ==================================================
    if (user) {
      user.tenantId = tenant._id;

      if (!user.role) {
        user.role = "employee";
      }

      await user.save();

      console.log(
        "✅ Existing user updated"
      );
    }

    // ==================================================
    // CREATE USER IF NOT FOUND
    // ==================================================
    if (!user) {
      const hashedPassword =
        await bcrypt.hash(
          "Admin123",
          10
        );

      user = await User.create({
        firstName: "Shashank",
        lastName: "Shekhar",
        email: "shashanksp02@gmail.com",
        password: hashedPassword,
        role: "employee",
        tenantId: tenant._id,
      });

      console.log(
        "✅ New user created"
      );
    }

    // ==================================================
    // FIX ADMIN USER
    // ==================================================
    const admin =
      await User.findOne({
        email: "admin@amdox.com",
      });

    if (admin) {
      admin.tenantId = tenant._id;

      if (!admin.role) {
        admin.role = "admin";
      }

      await admin.save();

      console.log(
        "✅ Admin tenant association verified"
      );
    }

    // ==================================================
    // FINAL VERIFICATION
    // ==================================================
    const verifiedUser =
      await User.findOne({
        email: "shashanksp02@gmail.com",
      }).select(
        "_id email tenantId role"
      );

    console.log(
      "=========================================="
    );

    console.log(
      "FINAL USER VERIFICATION"
    );

    console.log(
      "Email:",
      verifiedUser?.email
    );

    console.log(
      "User ID:",
      verifiedUser?._id?.toString()
    );

    console.log(
      "Tenant ID:",
      verifiedUser?.tenantId?.toString()
    );

    console.log(
      "Role:",
      verifiedUser?.role
    );

    console.log(
      "=========================================="
    );

    if (!verifiedUser) {
      throw new Error(
        "User verification failed"
      );
    }

    if (!verifiedUser.tenantId) {
      throw new Error(
        "User still does not have a tenantId"
      );
    }

    console.log(
      "🎉 User tenant setup completed successfully"
    );
  } catch (error) {
    console.error(
      "❌ User seed failed:",
      error
    );

    throw error;
  }
};