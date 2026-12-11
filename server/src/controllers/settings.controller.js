const Product = require("../models/product.model");
const User = require("../models/user.model")

const getInventorySettings = async (req, res) => {
    try {
        const user = await User.findById(req.user.userId).select("lowStockThreshold");

        if(!user){
            return res.status(404).json({ Message : "User not found"});
        }

        return res.status(200).json({ lowStockThreshold : user.lowStockThreshold});
    } catch (error) {
        console.error(error.message);
        return res.status(500).json({ Error : "Internal Server Error"});
    }
}

const updateInventorySettings = async (req, res) => {
    try {
        const { lowStockThreshold } = req.body;

        if(![5, 10, 20].includes(Number(lowStockThreshold))){
            return res.status(400).json({ Message : "Threshold must be 5, 10 or 20"});
        }

        const user = await User.findByIdAndUpdate(req.user.userId,
            {lowStockThreshold : Number(lowStockThreshold)},
            {   new : true,
                runValidators : true
            }
        ).select("lowStockThreshold");

        const products = await Product.find({ createdBy : user._id });

        for(const product of products) {
            await product.save();
        }

        if(!user) {
            return res.status(404).json({ Message : "User not found"});

        }

        return res.status(200).json({
            message : "Inventory Settings updated successfully",
            lowStockThreshold : user.lowStockThreshold
        })
    } catch (error) {
        console.error(error.message);
        return res.status(500).json({ Error : "Internal Server Error"});
    }
}

module.exports = {
    getInventorySettings,
    updateInventorySettings
}