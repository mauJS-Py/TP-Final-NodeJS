import Product from "../models/ProductModel.js";

class ProductRepository {
    async getProduct () {
        const products = await Product.find()
        return products
    }

    async getProductById (product_id) {
        const product_found = await Product.findById(product_id)
        return product_found
    }

    async createProduct (product_data) {
        const new_product = new Product(product_data)
        const now = new Date().toLocaleString()

        new_product.upload_date = now
        new_product.updated_date = now

        await new_product.save()
    }

    async updateProductById(product_id, new_product_data) {
        new_product_data.updated_date = new Date().toLocaleString()

        const product = await Product.findByIdAndUpdate(
            product_id,
            new_product_data,
            { new: true }
        )
        return product
    }

    async deleteProductById (product_id) {
        await Product.findByIdAndDelete(product_id)
    }
}

const product_repository = new ProductRepository()

export default product_repository