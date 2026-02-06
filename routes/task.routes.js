    import { Router } from "express";
    import Task from "../models/task.model.js";
    const router = Router();
    //Fetch task
    router.get("/get-tasks", async (req, res) => {
    // const {task , isCompleted , color , rotate} = req.body;
    try {
        const task = await Task.find();
        return res.status(200).json({ task: task, count: task.length });
    } catch (err) {
        res.status(500).json({ message: "something went wrong" });
        console.log(err.message);
    }
    });
    //fetch SIngle task by id
    router.get("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const task = await Task.findById(id);
        res.status(200).json({ task: task });
    } catch (err) {
        res.status(500).json({ mesage: "Somthing went worng" });
    }
    });

    //Create Task
    router.post("/create-task", async (req, res) => {
    try {
        const { text, isCompleted, color, rotate } = req.body;
        //Validation
        if (!text || !color || !rotate) {
        return res
            .status(500)
            .json({ messgae: "task colro and ratate cannot be empty" });
        }
        const newTask = await Task.create({ text, isCompleted, color, rotate });
        return res.status(201).json({ message: "task Created successfully" });
    } catch (err) {
        res.status(500).json({ message: "unable to create new task" });
    }
    });

    //Delete Task
    router.delete("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const task = await Task.findByIdAndDelete(id);
        if (!task) {
        return res.status(404).json({ message: "Task Not Found" });
        }
        res.status(200).json({ message: "Task Deleted Successfully" });
    } catch (err) {
        res.status(500).json("Something went wrong");
    }
    });

    //Update Task
    router.put("/:id", async (req, res) => {
    try {
        const {id} = req.params;
    const {text , isCompleted , color , rotate} = req.body;
    const updatedTask = await Task.findByIdAndUpdate(id , {text , isCompleted , color , rotate} , {new: true});
        if (!updatedTask) {
        return res.status(404).json({ message: "Task Not Found" });
        }
        return res.status(200).json({message: "Task Updated Successfull" , task: updatedTask})
    } catch (err) {
        res.status(500).json("Cannot update task");
    }
    });

    export default router;
