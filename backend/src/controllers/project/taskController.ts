import { Request, Response, NextFunction } from "express";
import taskService from "../../services/project/taskService";

class TaskController {
  async create(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const task = await taskService.createTask(
        req.body
      );

      res.status(201).json({
        success: true,
        data: task,
      });
    } catch (error) {
      next(error);
    }
  }

  async getById(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const task =
        await taskService.getTaskById(
          req.params.id
        );

      res.status(200).json({
        success: true,
        data: task,
      });
    } catch (error) {
      next(error);
    }
  }

  async getByProject(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const tasks =
        await taskService.getProjectTasks(
          req.params.projectId
        );

      res.status(200).json({
        success: true,
        data: tasks,
      });
    } catch (error) {
      next(error);
    }
  }

  async update(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const task =
        await taskService.updateTask(
          req.params.id,
          req.body
        );

      res.status(200).json({
        success: true,
        data: task,
      });
    } catch (error) {
      next(error);
    }
  }

  async delete(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      await taskService.deleteTask(
        req.params.id
      );

      res.status(200).json({
        success: true,
        message: "Task deleted successfully",
      });
    } catch (error) {
      next(error);
    }
  }
}

export default new TaskController();