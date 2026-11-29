const Product = require("../models/product.model");


const getAllProducts = async (req, res) => {
    try {
        const getProducts = await Product.find().sort({ createdAt : -1 });
    
        return res.status(200).json({getProducts});
    } catch (error) {
        console.error(error.message);
    }
}

const getRecentProducts = async (req, res) => {
    try {
        const recentProducts = await Product.find().sort({ createdAt : -1}).limit(3);

        return res.status(200).json({recentProducts});
    } catch (error) {
        console.error(error.message);
    }
}

const addProduct = async (req, res) => {
    const { productName, category, price, quantity } = req.body;

    
    try {
        if(!productName || !category || !price || !quantity) {
            return res.status(404).json({Message : "All Fields Are Required"});
        }

        const createProduct = await Product.create({
            productName,
            category,
            price,
            quantity,
            createdBy : req.user.userId
        });
    
        return res.status(201).json({
            Message: "Product Created Successfully",
            product: createProduct
        });
        
    } catch (error) {
        console.error(error.message);
        return res.status(500).json({ Message: "Failed to create product" });
    }

}

module.exports = {
    addProduct,
    getAllProducts,
    getRecentProducts
};