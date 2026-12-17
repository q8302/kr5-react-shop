function ProductCard({ product, onAddToCart, cartItem, onUpdateQuantity }) {
    return (
        <article className="product-card">
            {product.badge && (
                <span className="product-card__badge">{product.badge}</span>
            )}

            <img
                className="product-card__image"
                src={product.image}
                alt={product.title}
                loading="lazy"
            />

            <h3 className="product-card__title">{product.title}</h3>
            <p className="product-card__description">{product.description}</p>
            <p className="product-card__price">
                {product.price.toLocaleString('ru-RU')} руб.
            </p>
            <p className="product-card__status">
                {product.isAvailable ? 'В наличии' : 'Нет в наличии'}
            </p>

            <div style={{ marginTop: 'auto' }}>
                {!product.isAvailable ? (
                    <button
                        className="button button--primary product-card__button"
                        type="button"
                        disabled
                    >
                        Нет в наличии
                    </button>
                ) : cartItem ? (
                    <div className="quantity-control">
                        <button
                            className="quantity-btn"
                            type="button"
                            onClick={() => onUpdateQuantity(product.id, cartItem.quantity - 1)}
                        >
                            -
                        </button>
                        <span className="quantity-value">{cartItem.quantity}</span>
                        <button
                            className="quantity-btn"
                            type="button"
                            onClick={() => onUpdateQuantity(product.id, cartItem.quantity + 1)}
                        >
                            +
                        </button>
                    </div>
                ) : (
                    <button
                        className="button button--primary product-card__button"
                        type="button"
                        onClick={() => onAddToCart(product)}
                    >
                        В корзину
                    </button>
                )}
            </div>
        </article>
    );
}

export default ProductCard;