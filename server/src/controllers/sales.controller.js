const Notification = require("../models/notification.model");
const Product = require("../models/product.model");
const Sales = require("../models/sales.model");


const createSales = async (req, res) => {
    const { customerName, paymentMethod, items, totalAmount} = req.body;
    try {

        for(const item of items) {
            const product = await Product.findOne({
                _id : item.product,
                createdBy : req.currentUser.role === "staff" ? req.currentUser.ownerId : req.user.userId
            })

            if(product.quantity < item.quantity) {
                return res.status(400).json({ message : "Not Enough Stock"});
            }

            const previousStatus = product.status;

            product.quantity -= item.quantity;

            await product.save();

            if(product.status !== previousStatus && ["Low Stock", "Out of Stock"].includes(product.status)){
                const notification = await Notification.create({
                    ownerId : product.createdBy,
                    productId : product._id,
                    type : product.status,
                    message : `${product.productName} is ${product.status.toLowerCase()}.`
                })

                const socketIO = req.app.get("io");

                if(socketIO) {
                    socketIO.to(`owner:${product.createdBy.toString()}`)
                    .emit("newNotification", notification);
                }
            }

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
            createdBy : req.currentUser.role === "staff" ? req.currentUser.ownerId : req.user.userId
        })

        res.status(201).json({ message : "Sale created successfully"});
    } catch (error) {
        console.error(error.message);
        res.status(500).json({ Error : "Internal Server Error"});
    }
}

const getAllSales = async (req, res) => {
    try {
        const getSales = await Sales.find({createdBy : req.currentUser.role === "staff" ? req.currentUser.ownerId : req.user.userId}).sort({ createdAt : -1});
        if(!getSales) {
            return res.status(400).json({ Message : "Cannot Get Sales"});
        }

        res.status(200).json({ getSales });
    } catch (error) {
        res.status(500).json({ Message : "Internal Server Error"});
    }
}

const cancelSales = async (req, res) => {

    const ownerId = req.currentUser.role === "staff" ? req.currentUser.ownerId : req.user.userId;

    const saleId = req.params.saleId

    try {

        const sales = await Sales.findByIdAndUpdate(
            { _id : saleId,
                createdBy : ownerId
            },
            { status : "Cancelled"},
            { new : true }
        )

        for(const item of sales.items) {
           const product = await Product.findOne(
                {
                    _id : item.product,
                    createdBy : req.user.userId
                });

                product.quantity += item.quantity;
                
                await product.save();
            }

        await sales.save();

        res.status(201).json({ Message : "Sales Cancelled Successfully"});
    } catch (error) {
        res.status(500).json({ Error : "Internal Server Error"});
    }
}

const getRevenueAnalytics = async (req, res) => {
    try {

        const ownerId = req.currentUser.role === "staff" ? req.currentUser.ownerId : req.currentUser._id;

        const revenue = await Sales.aggregate([
            {
                $match : {
                    createdBy : ownerId,
                    status : "Completed",
                    createdAt : {
                        $gte : new Date(
                            Date.now() - 30 * 24 * 60 * 60 * 1000
                        )
                    }
                }
            },
            {
                $group : {
                    _id : {
                        $dateToString : {
                            format : "%Y-%m-%d",
                            date : "$createdAt",
                            timezone : "Asia/Karachi"
                        }
                    },
                    revenue : {
                        $sum : "$totalAmount"
                    }
                }
            },
            {
                $sort : {_id: 1}
            },
            {
                $project : {
                    _id : 0,
                    date : "$_id",
                    revenue : 1
                }
            }

        ]);

        res.status(200).json({ revenue });
    } catch (error) {
        res.status(500).json({ Message : "Internal Server Error"});
    }
}

module.exports = {
    createSales,
    getAllSales,
    cancelSales,
    getRevenueAnalytics
};