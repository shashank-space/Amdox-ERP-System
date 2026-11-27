import {
  Types,
} from "mongoose";

import Dashboard, {
  IDashboard,
} from "../../models/dashboard/Dashboard";

import Employee from "../../models/hr/Employee";
import Attendance from "../../models/hr/Attendance";
import Project from "../../models/project/Project";
import Inventory from "../../models/supplyChain/Inventory";
import JournalEntry from "../../models/finance/JournalEntry";

class DashboardRepository {
  // ==================================================
  // DASHBOARD CRUD
  // ==================================================

  async create(
    data: Partial<IDashboard>
  ): Promise<IDashboard> {
    return Dashboard.create(data);
  }

  async findById(
    id: string
  ): Promise<IDashboard | null> {
    return Dashboard.findById(id)
      .populate("widgets")
      .populate("createdBy");
  }

  async findByTenant(
    tenantId: string
  ): Promise<IDashboard[]> {
    const tenantObjectId =
      this.toObjectId(tenantId);

    return Dashboard.find({
      tenantId: tenantObjectId,
    }).populate("widgets");
  }

  async update(
    id: string,
    data: Partial<IDashboard>
  ): Promise<IDashboard | null> {
    return Dashboard.findByIdAndUpdate(
      id,
      data,
      {
        new: true,
      }
    );
  }

  async delete(
    id: string
  ): Promise<IDashboard | null> {
    return Dashboard.findByIdAndDelete(id);
  }

  // ==================================================
  // OBJECT ID HELPER
  // ==================================================

  private toObjectId(
    tenantId: string
  ): Types.ObjectId {
    if (
      !Types.ObjectId.isValid(tenantId)
    ) {
      throw new Error(
        "Invalid tenant ID"
      );
    }

    return new Types.ObjectId(
      tenantId
    );
  }

  // ==================================================
  // DASHBOARD OVERVIEW
  // ==================================================

  async getOverview(
    tenantId: string
  ) {
    const tenantObjectId =
      this.toObjectId(tenantId);

    // ==================================================
    // 1. TOTAL EMPLOYEE COUNT
    // ==================================================
    //
    // IMPORTANT:
    // Count ALL employees belonging to the tenant.
    //
    // Do NOT filter by status here.
    //
    // Example:
    // ACTIVE      -> counted
    // INACTIVE    -> counted
    // TERMINATED  -> counted
    //
    // This means if the employee page contains 5
    // employees, the dashboard will show 5.
    // ==================================================

    const employees =
      await Employee.countDocuments({
        tenantId: tenantObjectId,
      });

    // ==================================================
    // 2. PROJECT COUNT
    // ==================================================

    const projects =
      await Project.countDocuments({
        tenantId: tenantObjectId,
      });

    // ==================================================
    // 3. INVENTORY
    // ==================================================

    const inventoryResult =
      await Inventory.aggregate([
        {
          $match: {
            tenantId:
              tenantObjectId,
          },
        },

        {
          $group: {
            _id: null,

            totalQuantity: {
              $sum: {
                $convert: {
                  input: "$quantity",
                  to: "double",
                  onError: 0,
                  onNull: 0,
                },
              },
            },
          },
        },
      ]);

    const inventory =
      Number(
        inventoryResult[0]
          ?.totalQuantity ?? 0
      );

    // ==================================================
    // 4. REVENUE
    // ==================================================

    const financeResult =
      await JournalEntry.aggregate([
        {
          $match: {
            tenantId:
              tenantObjectId,

            creditAmount: {
              $exists: true,
              $ne: null,
            },
          },
        },

        {
          $group: {
            _id: null,

            totalRevenue: {
              $sum: {
                $convert: {
                  input:
                    "$creditAmount",
                  to: "double",
                  onError: 0,
                  onNull: 0,
                },
              },
            },
          },
        },
      ]);

    const revenue =
      Number(
        financeResult[0]
          ?.totalRevenue ?? 0
      );

    // ==================================================
    // REVENUE DEBUG
    // ==================================================

    console.log(
      "========== REVENUE DEBUG =========="
    );

    console.log(
      "Tenant ID:",
      tenantId
    );

    console.log(
      "Tenant ObjectId:",
      tenantObjectId.toString()
    );

    console.log(
      "Finance aggregation:",
      financeResult
    );

    console.log(
      "Dashboard Revenue:",
      revenue
    );

    console.log(
      "==================================="
    );

    // ==================================================
    // 5. MONTHLY REVENUE
    // ==================================================

    const monthlyRevenue =
      await JournalEntry.aggregate([
        {
          $match: {
            tenantId:
              tenantObjectId,

            date: {
              $exists: true,
              $ne: null,
            },
          },
        },

        {
          $group: {
            _id: {
              year: {
                $year: "$date",
              },

              month: {
                $month: "$date",
              },
            },

            revenue: {
              $sum: {
                $convert: {
                  input:
                    "$creditAmount",
                  to: "double",
                  onError: 0,
                  onNull: 0,
                },
              },
            },
          },
        },

        {
          $project: {
            _id: 0,

            year: "$_id.year",

            month: "$_id.month",

            revenue: 1,
          },
        },

        {
          $sort: {
            year: 1,
            month: 1,
          },
        },
      ]);

    // ==================================================
    // 6. PROJECT STATUS
    // ==================================================

    const projectStatus =
      await Project.aggregate([
        {
          $match: {
            tenantId:
              tenantObjectId,
          },
        },

        {
          $group: {
            _id: "$status",

            value: {
              $sum: 1,
            },
          },
        },

        {
          $project: {
            _id: 0,

            name: {
              $ifNull: [
                "$_id",
                "UNKNOWN",
              ],
            },

            value: 1,
          },
        },

        {
          $sort: {
            value: -1,
          },
        },
      ]);

    // ==================================================
    // 7. EMPLOYEES BY DEPARTMENT
    // ==================================================
    //
    // IMPORTANT:
    // No status filter.
    //
    // Every employee is included.
    // ==================================================

    const employeesByDepartment =
      await Employee.aggregate([
        {
          $match: {
            tenantId:
              tenantObjectId,
          },
        },

        {
          $group: {
            _id: "$department",

            employees: {
              $sum: 1,
            },
          },
        },

        {
          $project: {
            _id: 0,

            department: {
              $cond: [
                {
                  $or: [
                    {
                      $eq: [
                        "$_id",
                        null,
                      ],
                    },

                    {
                      $eq: [
                        "$_id",
                        "",
                      ],
                    },
                  ],
                },

                "Unassigned",

                "$_id",
              ],
            },

            employees: 1,
          },
        },

        {
          $sort: {
            employees: -1,
          },
        },
      ]);

    // ==================================================
    // 8. DEPARTMENT PERFORMANCE
    // ==================================================
    //
    // IMPORTANT:
    // No status filter.
    //
    // All employees are included.
    // ==================================================

    const departmentPerformance =
      await Employee.aggregate([
        {
          $match: {
            tenantId:
              tenantObjectId,
          },
        },

        {
          $group: {
            _id: "$department",

            employeeCount: {
              $sum: 1,
            },

            employeeIds: {
              $push: "$_id",
            },
          },
        },

        // ------------------------------------------------
        // Attendance lookup
        // ------------------------------------------------

        {
          $lookup: {
            from: "attendances",

            let: {
              employeeIds:
                "$employeeIds",
            },

            pipeline: [
              {
                $match: {
                  tenantId:
                    tenantObjectId,
                },
              },

              {
                $match: {
                  $expr: {
                    $in: [
                      "$employeeId",
                      "$$employeeIds",
                    ],
                  },
                },
              },
            ],

            as: "attendance",
          },
        },

        // ------------------------------------------------
        // Department performance
        // ------------------------------------------------

        {
          $project: {
            _id: 0,

            department: {
              $cond: [
                {
                  $or: [
                    {
                      $eq: [
                        "$_id",
                        null,
                      ],
                    },

                    {
                      $eq: [
                        "$_id",
                        "",
                      ],
                    },
                  ],
                },

                "Unassigned",

                "$_id",
              ],
            },

            employees:
              "$employeeCount",

            attendance: {
              $cond: [
                {
                  $gt: [
                    {
                      $size:
                        "$attendance",
                    },

                    0,
                  ],
                },

                {
                  $multiply: [
                    {
                      $divide: [
                        {
                          $size: {
                            $filter: {
                              input:
                                "$attendance",

                              as: "record",

                              cond: {
                                $and: [
                                  {
                                    $ne: [
                                      "$$record.checkIn",
                                      null,
                                    ],
                                  },

                                  {
                                    $ne: [
                                      "$$record.checkOut",
                                      null,
                                    ],
                                  },
                                ],
                              },
                            },
                          },
                        },

                        {
                          $size:
                            "$attendance",
                        },
                      ],
                    },

                    100,
                  ],
                },

                0,
              ],
            },

            productivity: {
              $literal: null,
            },

            satisfaction: {
              $literal: null,
            },
          },
        },

        {
          $sort: {
            employees: -1,
          },
        },
      ]);

    // ==================================================
    // FINAL DEBUG
    // ==================================================

    console.log(
      "========== DASHBOARD OVERVIEW =========="
    );

    console.log(
      "Tenant ID:",
      tenantId
    );

    console.log(
      "Employees:",
      employees
    );

    console.log(
      "Projects:",
      projects
    );

    console.log(
      "Inventory:",
      inventory
    );

    console.log(
      "Revenue:",
      revenue
    );

    console.log(
      "Monthly Revenue:",
      monthlyRevenue
    );

    console.log(
      "Project Status:",
      projectStatus
    );

    console.log(
      "Employees By Department:",
      employeesByDepartment
    );

    console.log(
      "Department Performance:",
      departmentPerformance
    );

    console.log(
      "========================================"
    );

    // ==================================================
    // RETURN
    // ==================================================

    return {
      employees,

      projects,

      revenue,

      inventory,

      monthlyRevenue,

      projectStatus,

      employeesByDepartment,

      departmentPerformance,
    };
  }
}

export default new DashboardRepository();