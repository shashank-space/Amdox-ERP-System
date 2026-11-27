import { ITask } from "../../models/project/Task";
import taskRepository from "../../repositories/project/taskRepository";
import projectRepository from "../../repositories/project/projectRepository";

class TaskService {
  async createTask(data: Partial<ITask>) {
    const project = await projectRepository.findById(
      data.projectId!.toString()
    );

    if (!project) {
      throw new Error("Project does not exist");
    }

    return await taskRepository.create(data);
  }

  async getTaskById(taskId: string) {
    const task = await taskRepository.findById(taskId);

    if (!task) {
      throw new Error("Task not found");
    }

    return task;
  }

  async getProjectTasks(projectId: string) {
    return await taskRepository.findByProject(projectId);
  }

  async updateTask(
    taskId: string,
    data: Partial<ITask>
  ) {
    const task = await taskRepository.update(taskId, data);

    if (!task) {
      throw new Error("Task not found");
    }

    return task;
  }

  async deleteTask(taskId: string) {
    const task = await taskRepository.delete(taskId);

    if (!task) {
      throw new Error("Task not found");
    }

    return task;
  }
}

export default new TaskService();