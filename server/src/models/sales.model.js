const mongoose = require("mongoose");

const saleSchema = mongoose.Schema({
    createdBy : {
        type : mongoose.Schema.Types.ObjectId
    },
    customerName : {
        type : String,
        default : "Walk-in Customer"
    },
    items : [
        {
            product : {
                type : mongoose.Schema.Types.ObjectId,
                ref: "Product",
                required : true
            },
            quantity : {
                type : Number,
                required : true,
                min: 1
            }
        }
    ],
    status : {
        type : String,
        enum : ["Completed", "Cancelled"],
        default : "Completed"
    },
    totalAmount : {
        type : Number,
        required : true
    },
    paymentMethod : {
        type : String,
        enum : ["Cash", "Card", "Bank Transfer"],
        required: true
    }
}, {timestamps : true});

const Sales = mongoose.model("Sale", saleSchema);

module.exports = Sales;