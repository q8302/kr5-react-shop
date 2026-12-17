import { Link } from 'react-router-dom';

function CartPage({ cart = [], onRemove, onUpdateQuantity }) {
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    function clearCart() {
        if (window.confirm('Вы уверены, что хотите очистить корзину?')) {
            cart.forEach((item) => onRemove(item.id));
        }
    }

    if (!cart || cart.length === 0) {
        return (
            <main className="app-main" style={{ padding: '48px 16px', textAlign: 'center' }}>
                <h1>Ваша корзина</h1>
                <div style={{ fontSize: 64, margin: '24px 0' }}>🛒</div>
                <h2>Ваша корзина пуста</h2>
                <p style={{ color: 'var(--color-muted)' }}>
                    Добавьте товары из каталога, чтобы сделать заказ.
                </p>
                <Link className="button button--primary" to="/catalog">
                    Перейти в каталог
                </Link>
            </main>
        );
    }

    return (
        <main className="app-main" style={{ padding: '48px 16px', maxWidth: 900, margin: '0 auto' }}>
            <h1>Ваша корзина</h1>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginTop: 24 }}>
                {cart.map((item) => (
                    <div
                        key={item.id}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 20,
                            background: '#fff',
                            padding: 16,
                            borderRadius: 12,
                            border: '1px solid var(--color-border)',
                        }}
                    >
                        <img
                            src={item.image}
                            alt={item.title}
                            style={{
                                width: 80,
                                height: 80,
                                objectFit: 'cover',
                                borderRadius: 8,
                                background: '#fdf0f5',
                            }}
                        />

                        <div style={{ flex: 1 }}>
                            <h3 style={{ margin: '0 0 4px', fontSize: 18 }}>{item.title}</h3>
                            <p style={{ margin: 0, color: 'var(--color-muted)', fontSize: 14 }}>
                                {item.price.toLocaleString('ru-RU')} руб.
                            </p>
                        </div>

                        <div className="quantity-control">
                            <button
                                className="quantity-btn"
                                type="button"
                                onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                            >
                                -
                            </button>
                            <span className="quantity-value">{item.quantity}</span>
                            <button
                                className="quantity-btn"
                                type="button"
                                onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                            >
                                +
                            </button>
                        </div>

                        <div style={{ fontWeight: 800, fontSize: 18, color: 'var(--color-primary)', width: 100, textAlign: 'right' }}>
                            {(item.price * item.quantity).toLocaleString('ru-RU')} руб.
                        </div>

                        <button
                            type="button"
                            onClick={() => onRemove(item.id)}
                            style={{
                                background: 'none',
                                border: 'none',
                                color: 'var(--color-danger)',
                                cursor: 'pointer',
                                fontSize: 20,
                                padding: 8,
                            }}
                            aria-label="Удалить товар"
                        >
                            ✕
                        </button>
                    </div>
                ))}
            </div>

            <div
                style={{
                    marginTop: 24,
                    padding: 24,
                    borderRadius: 12,
                    border: '1px solid var(--color-border)',
                    background: '#fff',
                }}
            >
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16, fontSize: 20 }}>
                    <span>Итого:</span>
                    <strong>{total.toLocaleString('ru-RU')} руб.</strong>
                </div>

                <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
                    <button type="button" className="button button--secondary" onClick={clearCart}>
                        Очистить корзину
                    </button>
                    <Link className="button button--primary" to="/order">
                        Перейти к оформлению
                    </Link>
                </div>
            </div>
        </main>
    );
}

export default CartPage;