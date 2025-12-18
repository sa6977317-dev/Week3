import infoUser from "../models/userData.js";

const getUserTasks = async (req, res) => {
  try {
    // Retrieve all tasks from the database
    const tasksList = await infoUser.find();

    // Send tasks in response
    res.status(200).json({
      message: tasksList,
    });
  } catch (err) {
    console.error("Error fetching tasks:", err);
    res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

export default getUserTasks;
