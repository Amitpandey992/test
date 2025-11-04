import Category from "../models/category.model.js";

export class CategoryController {
    static async addCategory(req, res) {
        try {
            const { name, description } = req.body;

            if (!name || !description) {
                return res.status(404).json({
                    success: false,
                    data: null,
                    message: "All Fields Are Required",
                });
            }

            const category = await Category.create({
                name,
                description,
            });

            res.status(201).json({
                success: true,
                data: category,
                message: "Category Added Successfully",
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                data: null,
                message: error?.response?.data?.message || error.message,
            });
        }
    }

    static async fetchCategory(req, res) {
        try {
            const category = await Category.find({});

            res.status(201).json({
                success: true,
                data: category,
                message: "Category fetched Successfully",
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                data: null,
                message: error?.response?.data?.message || error.message,
            });
        }
    }
}
