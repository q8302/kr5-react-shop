import { products } from '../data/products.js';

export function getProducts() {
    return products;
}

export function fetchProducts() {
    return products;
}

export function getProductById(id) {
    const numericId = Number(id);
    return products.find((product) => product.id === numericId);
}

export default products;