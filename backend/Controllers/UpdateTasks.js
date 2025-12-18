import infoUser from "../models/userData.js";

const markTaskComplete = async (req, res) => {
  try {
    const taskInfo = req.body; // get task info from request body

    if (!taskInfo || !taskInfo._id) {
      return res.status(400).json({ message: "Task ID is required" });
    }

    // Update the task's completed status to true
    const updateResult = await infoUser.updateOne(
      { _id: taskInfo._id },
      { $set: { completed: true } }
    );

    res.status(200).json({
      message: "Task marked as completed",
    });
  } catch (err) {
    console.error("Error marking task complete:", err);
    res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

export default markTaskComplete;
