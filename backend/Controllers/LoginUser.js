import bcrypt from "bcrypt";
import jsonwebtoken from "jsonwebtoken";
import { validationResult } from "express-validator";
import infoUser from "../models/userData.js";

const loginUser = async (req, res) => {
  try {
    // Validate request input using express-validator
    const validationErrors = validationResult(req);
    if (!validationErrors.isEmpty()) {
      return res.status(400).json({ message: validationErrors.array() });
    }

    const { email: userEmail, password: userPassword } = req.body;

    // Ensure both email and password are provided
    if (!userEmail || !userPassword) {
      return res
        .status(400)
        .json({ message: "Email and password are required" });
    }

    // Search for the user in the database
    const existingUser = await infoUser.findOne({ email: userEmail });
    if (!existingUser) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // Compare provided password with hashed password in DB
    const passwordMatch = await bcrypt.compare(
      userPassword,
      existingUser.password
    );
    if (!passwordMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // Create JWT token
    const authToken = jsonwebtoken.sign(
      { id: existingUser._id, email: existingUser.email },
      process.env.SECRET_KEY
    );

    return res.status(200).json({
      message: "Login successful",
      token: authToken,
    });
  } catch (error) {
    console.error("Login Error:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

export default loginUser;
