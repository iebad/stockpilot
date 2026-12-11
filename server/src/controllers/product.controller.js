const Notification = require("../models/notification.model");
const Product = require("../models/product.model");
const User = require("../models/user.model");


const getAllProducts = async (req, res) => {
    try {
        const getProducts = await Product.find({ createdBy : req.currentUser.role === "staff" ? req.currentUser.ownerId : req.user.userId }).sort({ createdAt : -1 });
    
        return res.status(200).json({getProducts});
    } catch (error) {
        console.error(error.message);
    }
}

const getRecentProducts = async (req, res) => {
    try {
        const recentProducts = await Product.find({ createdBy : req.user.userId }).sort({ createdAt : -1}).limit(3);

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
            createdBy : req.currentUser.role === "staff" ?
            req.currentUser.ownerId : req.user.userId
        });

        if(createProduct.status === "Low Stock" || createProduct.status === "Out of Stock") {
            const notification = await Notification.create({
                ownerId : createProduct.createdBy,
                productId : createProduct._id,
                type : createProduct.status,
                message : `${createProduct.productName} is ${createProduct.status.toLowerCase()}.`
            })

            const io = req.app.get("io");
    
            if(io){
                io.to(`owner:${createProduct.createdBy.toString()}`)
                .emit("newNotification", notification)
            }
        }

    
        return res.status(201).json({
            Message: "Product Created Successfully",
            product: createProduct
        });
        
    } catch (error) {
        console.error(error.message);
        return res.status(500).json({ Message: "Failed to create product" });
    }

}

const updateProduct = async (req, res) => {
    try {
        const ownerId = req.currentUser.role === "staff" ? req.currentUser.ownerId : req.user.userId;

        const { productName, category, price, quantity } = req.body;

        const owner = await User.findById(ownerId).select("lowStockThreshold");
        
        const threshold = owner?.lowStockThreshold ?? 10;
        const numericQuantity = Number(quantity);

        const status = numericQuantity === 0 ? "Out of Stock" : numericQuantity <= threshold ? "Low Stock" : "In Stock";

        const product = await Product.findOneAndUpdate(
            { _id : req.params.id,
                createdBy : ownerId
            },
            {
                productName,
                category,
                price,
                quantity : numericQuantity,
                status
            },
            { new : true,
                runValidators : true
             }
        )


        if(!product) {
            return res.status(404).json({ Message : "Product not found"});
        }
    
        res.status(200).json({ Message : "Product Update Successfully"});
    } catch (error) {
        console.error(error.message);
        return res.status(500).json({ Error : "Internal Server Error"});
    }
}

const removeProduct = async (req, res) => {
    try {
        const ownerId = req.currentUser.role === "staff" ? req.currentUser.ownerId : req.user.userId;
    
        const product = await Product.findByIdAndDelete({
            _id : req.params.id,
            createdBy : ownerId
        });
    
        res.status(200).json({ Message : "Product Removed Successfully" });
    } catch (error) {
        console.error(error.message);
        return res.status(500).json({ Error : "Internal Server Error"});
    }
}

module.exports = {
    addProduct,
    getAllProducts,
    getRecentProducts,
    updateProduct,
    removeProduct
};