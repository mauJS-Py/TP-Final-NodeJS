import product_service from "../services/product.service.js"
import product_repository from "../repositories/product.repository.js"

class ProductController {
    async getProduct(request, response) {
        const products = await product_service.getProducts()
        response.json({
            message: "Lista de productos obtenida:",
            data: {
                products: products
            }
        })
    }

    async getProductById(request, response) {
        const product_id = request.params.product_id
        const product_found = await product_repository.getProductById(product_id)

        if (!product_found) {
            return response.json({
                message: 'Producto no encontrado'
            })
        }
        
        return response.json({
            message: 'Producto encontrado',
            data: {
                product: product_found
            }
        })
    }

    async postProduct(request, response) {
        const new_product_data = {
            measures: request.body.measures,
            material: request.body.material,
            color: request.body.color,
            img: request.body.img,
            origin: request.body.origin,
            price: request.body.price,
            us_dollars: request.body.us_dollars,
            discount: request.body.discount,
            installments: request.body.installments,
            surcharge_percentage: request.body.surcharge_percentage,
            free_shipping_day: request.body.free_shipping_day
        }
        await product_repository.createProduct(new_product_data)

        const products = await product_service.getProducts();

        response.json({
            message: "Producto creado exitosamente",
            data: {
                products: products
            }
        })
    }

    async putProduct(request, response) {
        const product_id = request.params.product_id
        const product_found = await product_repository.getProductById(product_id)
        const update_fields = {}
        const fields = [
            'measures',
            'material',
            'color',
            'img',
            'origin',
            'price',
            'us_dollars',
            'discount',
            'installments',
            'surcharge_percentage',
            'free_shipping_day'
        ];

        if (!product_found) {
            return response.json({
                message: 'Producto no encontrado'
            })
        }

        fields.forEach(field => {
            if (request.body[field] !== undefined) {
                update_fields[field] = request.body[field]
            }
        })

        await product_repository.updateProductById(product_id, update_fields)

        const product_updated = await product_repository.getProductById(product_id)
        
        return response.json({
            message: 'Producto actualizado',
            data: {
                product: product_updated
            }
        })
    }

    async deleteProduct(request, response) {
        const product_id = request.params.product_id
        const product_found = await product_repository.getProductById(product_id)

        if (!product_found) {
            return response.json({
                message: 'Producto no encontrado'
            })
        }

        await product_repository.deleteProductById(product_id)

        const products = await product_service.getProducts();

        response.json({
            message: "Lista de productos actualizada:",
            data: {
                products: products
            }
        })
    }
}

const product_controller = new ProductController()

export default product_controller