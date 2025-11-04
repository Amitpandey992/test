import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./models/index.js";
import authRoute from "./routes/auth.route.js";
import productRoute from "./routes/product.route.js";
import categoryRoute from "./routes/category.route.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(cors());
app.use((req, res, next) => {
    console.log(req.method, req.url);
    next();
});

app.use("/api/auth", authRoute);
app.use("/api/product", productRoute);
app.use("/api/category", categoryRoute);

app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
});

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
});
