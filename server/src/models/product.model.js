const mongoose = require("mongoose");

const productSchema = mongoose.Schema({
    productName : {
        type : String,
        required : true,
    },
    description : {
        type : String,
        // required : true
    },
    category : {
        type : String,
        required : true
    },
    price : {
        type : Number,
        required : true
    },
    quantity : {
        type : Number,
        required : true,
        min : 0
    },
    status : {
        type : String,
        enum : ["Out of Stock", "Low Stock", "In Stock"],
        default : "In Stock"
    },
    createdBy : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "User",
        required : true
    }
}, {timestamps : true});

productSchema.pre("save", function () {
    if(this.quantity === 0) {
        this.status = "Out of Stock";
    }else if (this.quantity >= 10) {
        this.status = "In Stock";
    } else {
        this.status = "Low Stock";
    }
})

const Product = mongoose.model("Product", productSchema);

module.exports = Product;