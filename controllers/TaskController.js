import TaskListModel from "../models/TaskListModel.js";

export const TaskListController = async (req, res, next) => {
    try {
        const tasks = await TaskListModel.find()
        if (!tasks || tasks.length === 0) {
            return res.status(404).json({
                success: false,
                message: "No tasks found",
                data: [],
            });
        }

        return res.status(200).json({
            success: true,
            message: "Tasks fetched successfully",
            data: tasks,
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "Server error",
        });
    }
};

export const AddTaskController = async (req, res, next) => {
    try {
        const { task } = req.body;

        if (!task) {
            return res.status(400).json({
                success: false,
                message: "Task is required",
            });
        }

        const newTask = await TaskListModel.create({ task });

        return res.status(201).json({
            success: true,
            message: "Task added successfully",
            data: newTask,
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "Server error",
        });
    }
};

export const DeleteTaskController = async (req, res) => {
    try {
        const { id } = req.params;

        const deletedTask = await TaskListModel.findByIdAndDelete(id);

        if (!deletedTask) {
            return res.status(404).json({
                success: false,
                message: "Task not found",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Task deleted successfully",
            data: deletedTask,
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "Invalid task id",
        });
    }
};
