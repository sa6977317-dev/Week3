import express from "express";
import createNewTask from "../Controllers/CreateTask.js";
import getUserTasks from "../Controllers/GetUserTasks.js";
import markTaskComplete from "../Controllers/UpdateTasks.js";
import removeTask from "../Controllers/DeleteTask.js";
import editTaskController from "../Controllers/EditTask.js";

let router = express.Router();

router.post("/createtask", createNewTask);

router.delete("/removetask", removeTask);

router.get("/getUserTasks", getUserTasks);

router.post("/completetask", markTaskComplete);

router.post("/edittask", editTaskController);

export default router;
