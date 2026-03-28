import prisma from './prisma/client.js';
import { products } from './constants/product.js';

const DefaultData = async () => {
    try {
        await prisma.product.deleteMany();
        await prisma.product.createMany({ data: products });

        console.log('Data imported Successfully');
        
    } catch (error) {
        console.log('Error: ', error.message);
    }
}

export default DefaultData;