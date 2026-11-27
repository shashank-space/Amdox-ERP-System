import Budget, { IBudget } from "../../models/project/Budget";

export class BudgetRepository {
  async create(data: Partial<IBudget>): Promise<IBudget> {
    return await Budget.create(data);
  }

  async findById(id: string): Promise<IBudget | null> {
    return await Budget.findById(id);
  }

  async findByProject(
    projectId: string
  ): Promise<IBudget | null> {
    return await Budget.findOne({ projectId });
  }

  async update(
    id: string,
    data: Partial<IBudget>
  ): Promise<IBudget | null> {
    return await Budget.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true,
    });
  }

  async delete(id: string): Promise<IBudget | null> {
    return await Budget.findByIdAndDelete(id);
  }
}

export default new BudgetRepository();