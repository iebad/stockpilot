const Product = require("../models/product.model");
const Sales = require("../models/sales.model");


const createSales = async (req, res) => {
    const { customerName, paymentMethod, items, totalAmount} = req.body;
    try {

        for(const item of items) {
            const product = await Product.findOne({
                _id : item.product,
                createdBy : req.user.userId
            })

            if(product.quantity < item.quantity) {
                return res.status(400).json({ message : "Not Enough Stock"});
            }

            product.quantity -= item.quantity;

            await product.save();
        }

        if(!customerName || !paymentMethod || !items || !totalAmount){
           return res.status(404).json({ Message : "Fill All the Fields"});
        }

        const sales = await Sales.create({
            customerName,
            paymentMethod,
            items,
            totalAmount,
            status : "Completed",
            createdBy : req.user.userId
        })

        res.status(201).json({ message : "Sale created successfully"});
    } catch (error) {
        res.status(403).json({ Message : error.message});
    }
}

const getAllSales = async (req, res) => {
    try {
        const getSales = await Sales.find({createdBy : req.user.userId});
        if(!getSales) {
            return res.status(400).json({ Message : "Cannot Get Sales"});
        }

        res.status(200).json({ getSales });
    } catch (error) {
        res.status(500).json({ Message : "Internal Server Error"});
    }
}

const cancelSales = async (req, res) => {

    const saleId = req.params.saleId

    try {
        const sales = await Sales.findByIdAndUpdate(saleId, 
            { status : "Cancelled"},
            { new : true }
        );

        res.status(201).json({ Message : "Sales Cancelled Successfully"});
    } catch (error) {
        res.status(500).json({ Error : "Internal Server Error"});
    }
}

module.exports = {
    createSales,
    getAllSales,
    cancelSales
};