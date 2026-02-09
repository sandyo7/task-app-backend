import mongoose from "mongoose";

const TaskListSchema = mongoose.Schema({
    task: {
        type: String,
        required: true,
    },
},
    { timestamps: true }  // adds createdAt & updatedAt
)

const TaskListModel = mongoose.model("TaskList", TaskListSchema)

export default TaskListModel