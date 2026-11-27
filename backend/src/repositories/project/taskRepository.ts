import Task, { ITask } from "../../models/project/Task";

export class TaskRepository {
  async create(data: Partial<ITask>): Promise<ITask> {
    return await Task.create(data);
  }

  async findById(id: string): Promise<ITask | null> {
    return await Task.findById(id);
  }

  async findByProject(projectId: string): Promise<ITask[]> {
    return await Task.find({ projectId })
      .populate("assigneeId")
      .sort({ createdAt: -1 });
  }

  async update(
    id: string,
    data: Partial<ITask>
  ): Promise<ITask | null> {
    return await Task.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true,
    });
  }

  async delete(id: string): Promise<ITask | null> {
    return await Task.findByIdAndDelete(id);
  }
}

export default new TaskRepository();