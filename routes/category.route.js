import express from "express";
import { CategoryController } from "../controllers/category.controller.js";

const router = express.Router();

router.post("/", CategoryController.addCategory);
router.get("/", CategoryController.fetchCategory);

export default router;
