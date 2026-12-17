import ProductCard from './ProductCard.jsx';

function ProductList({ products, onAddToCart, cart = [], onUpdateQuantity }) {
    return (
        <div className="products-grid">
            {products.map((product) => {
                const cartItem = cart.find((item) => item.id === product.id);
                return (
                    <ProductCard
                        key={product.id}
                        product={product}
                        onAddToCart={onAddToCart}
                        cartItem={cartItem}
                        onUpdateQuantity={onUpdateQuantity}
                    />
                );
            })}
        </div>
    );
}

export default ProductList;