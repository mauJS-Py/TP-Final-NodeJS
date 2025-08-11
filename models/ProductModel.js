import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema(
    {
        measures: {
            type: String,
            required: true
        },
        material: {
            type: String,
            required: true
        },
        color: {
            type: String,
            required: true
        },
        img: {
            type: String,
            required: true
        },
        origin: {
            type: String,
            required: true
        },
        price: {
            type: Number,
            required: true
        },
        us_dollars: {
            type: Boolean,
            required: true,
            default: false
        },
        discount: {
            type: Number,
            required: true,
            default: 0
        },
        installments: {
            type: Number,
            required: true,
        },
        surcharge_percentage: {
            type: Number,
            required: true,
            default: 0
        },
        free_shipping_day: {
            type: String,
            required: true
        },
        upload_date: {
            type: String,
            required: true,
            default: new Date().toLocaleString()
        },
        updated_date: {
            type: String,
            required: true,
            default: new Date().toLocaleString()
        }
    }
)

const Product = mongoose.model('product', ProductSchema)

export default Product