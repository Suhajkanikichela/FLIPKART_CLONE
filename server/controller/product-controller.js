import prisma from '../prisma/client.js';


export const getProducts = async (request, response) => {
    try {
        const products = await prisma.product.findMany();
        response.json(products);
    } catch (error) {
        response.status(500).json({ message: error.message });
    }
}

export const getProductById = async (request, response) => {
    try {
        const product = await prisma.product.findUnique({
            where: { id: request.params.id }
        });

        if (!product) {
            return response.status(404).json({ message: 'Product not found' });
        }

        response.json(product);
    } catch (error) {
        response.status(500).json({ message: error.message });
    }
}