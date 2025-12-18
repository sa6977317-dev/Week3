import userData from "../models/userData.js";

const removeTask = async (req, res) => {
  try {
    const taskInfo = req.body; // get task info from request body

    if (!taskInfo || !taskInfo._id) {
      return res.status(400).json({
        success: false,
        message: "Task ID is required",
      });
    }

    // Delete the task
    const result = await userData.deleteOne({ _id: taskInfo._id });

    res.status(200).json({
      success: true,
      message: "Task deleted successfully",
      deletedTask: result,
    });
  } catch (err) {
    console.error("Error deleting task:", err);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: err.message,
    });
  }
};

export default removeTask;
