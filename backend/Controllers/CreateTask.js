import infoUser from "../models/userData.js";

const createNewTask = async (req, res) => {
  try {
    // Destructure request body with new variable names
    const { task, description, date } = req.body;

    // Create a new task object
    const taskRecord = {
      task,
      description,
      date,
    };

    // Insert the new task into the database
    await infoUser.insertOne(taskRecord);

    // Send success response
    res.status(201).json({
      success: true,
      message: "Task created successfully",
    });
  } catch (error) {
    console.error("Error while creating task:", error);
    res.status(500).json({
      success: false,
      message: "Server encountered an error",
    });
  }
};

export default createNewTask;
