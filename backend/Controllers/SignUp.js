import { validationResult } from "express-validator";
import bcrypt from "bcrypt";
import jsonwebtoken from "jsonwebtoken";
import infoUser from "../models/userData.js";

const registerUser = async (req, res) => {
  try {
    // 1️⃣ Check for validation errors from express-validator
    const validationErrors = validationResult(req);

    if (!validationErrors.isEmpty()) {
      return res.status(400).json({
        message: validationErrors.array(),
      });
    }

    // 2️⃣ Extract data from request body
    const { name, email, password } = await req.body;

    console.log(await req.body);

    // 3️⃣ Check if the user already exists
    const existingUser = await infoUser.findOne({ email: email });

    if (existingUser) {
      return res.status(409).json({
        message: "User already registered. Please login.",
      });
    }

    // 4️⃣ Hash the password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 5️⃣ Create new user in database
    const newUser = await infoUser.create({
      name: name,
      email: email,
      password: hashedPassword,
    });

    // 6️⃣ Generate JWT token
    const authToken = jsonwebtoken.sign(
      {
        id: newUser._id,
        email: newUser.email,
      },
      process.env.SECRET_KEY
    );

    // 7️⃣ Send success response with token
    return res.status(201).json({
      message: "Signup successful!",
      token: authToken,
    });
  } catch (error) {
    console.error("Signup Error:", error.message);

    return res.status(500).json({
      message: "Server error. Please try again later.",
    });
  }
};

export default registerUser;
