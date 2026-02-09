import express from "express"
import { TaskListController, AddTaskController, DeleteTaskController } from "../controllers/TaskController.js"

const router = express.Router()

router.get("/tasks", TaskListController);
router.post("/addTask", AddTaskController);
router.delete("/tasks/:id", DeleteTaskController);

export default router;

