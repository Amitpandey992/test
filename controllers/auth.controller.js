import User from "../models/user.model.js";
import bcrypt from "bcrypt";
import jwt from 'jsonwebtoken'

export class AuthController {
    static async register(req, res) {
        try {
            const { name, email, password } = req.body;
            if (!name || !email || !password) {
                return res
                    .status(400)
                    .json({ message: "Name, email and password are required" });
            }
            if (await User.findOne({ email })) {
                return res.status(400).json({ message: "User already exists" });
            }
            const hashedPassword = await bcrypt.hash(password, 10);
            const user = await User.create({
                name,
                email,
                password: hashedPassword,
            });
            res.status(201).json({
                success: true,
                data: user,
                message: "User registered successfully",
            });
        } catch (error) {
            res.status(500).json({
                message: "Failed to register user",
                error: error.message,
            });
        }
    }

    static async login(req, res) {
        try {
            const { email, password } = req.body;
            const user = await User.findOne({ email });
            if (!user) {
                return res
                    .status(401)
                    .json({ message: "Invalid email or password" });
            }
            const comparePassword = await bcrypt.compare(
                password,
                user.password
            );
            if (!comparePassword) {
                return res
                    .status(401)
                    .json({ message: "Invalid email or password" });
            }

            const token = await jwt.sign(
                { id: user._id, role: "user" },
                process.env.JWT_SECRET_KEY
            );
            res.status(200).json({
                success: true,
                data: token,
                message: "Login successful",
            });
        } catch (error) {
            res.status(500).json({
                message: "Failed to login",
                error: error.message,
            });
        }
    }
}
