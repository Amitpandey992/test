import Product from "../models/product.model.js";

export class ProductController {
    static async fetchProduct(req, res) {
        try {
            const response = await Product.aggregate([
                {
                    $lookup: {
                        from: "categories",
                        localField: "category",
                        foreignField: "_id",
                        as: "category",
                    },
                },
                { $unwind: "$category" },
            ]);

            res.status(200).json({
                success: true,
                data: response,
                message: "Product fetched successfully",
            });
        } catch (error) {
            return res.status(500).json({
                success: false,
                data: null,
                message:
                    error?.response?.data?.message ||
                    error.message ||
                    "Error Fetching Product",
            });
        }
    }

    static async addProduct(req, res) {
        try {
            const { name, price, description, category } = req.body;

            if (!name || !price || !description || !category) {
                return res.status(400).json({
                    success: false,
                    data: null,
                    message: "All Fields Are Required.",
                });
            }

            const product = await Product.create({
                name,
                price,
                description,
                category,
            });

            res.status(201).json({
                success: true,
                data: product,
                message: "Prodct added successfully",
            });
        } catch (error) {
            return res.status(500).json({
                success: false,
                data: null,
                message: error?.response?.data?.message || error.message,
            });
        }
    }
}
