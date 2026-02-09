import mongoose from "mongoose"

const TaskListSchema = new mongoose.Schema({
    task: {
        type: String,
        required: true,
    },
});

module.exports = mongoose.model("Task", TaskListSchema);
