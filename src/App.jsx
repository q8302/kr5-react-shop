import { Routes, Route } from 'react-router-dom';
import './App.css';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import CatalogPage from './pages/CatalogPage';
import ProductPage from './pages/ProductPage';
import OrderPage from './pages/OrderPage';
import CartPage from './pages/CartPage';
import NotFoundPage from './pages/NotFoundPage';
import ContactsPage from './pages/ContactsPage';
import ScrollToTop from './components/ScrollToTop';
import Toast from './components/Toast';
import { useLocalStorage } from './hooks/useLocalStorage';
import { addToCart, removeFromCart, updateQuantity, getTotalItems } from './utils/cartUtils';

function App() {
    const [cart, setCart] = useLocalStorage('react-shop-cart', []);
    const cartCount = getTotalItems(cart);

    function handleAddToCart(product) {
        setCart((prev) => addToCart(prev, product));
        window.dispatchEvent(
            new CustomEvent('zyza-toast', { detail: `«${product.title}» добавлен в корзину 🛒` })
        );
    }

    function handleRemoveFromCart(productId) {
        setCart((prev) => removeFromCart(prev, productId));
    }

    function handleUpdateQuantity(productId, quantity) {
        setCart((prev) => updateQuantity(prev, productId, quantity));
    }

    return (
        <div className="app">
            <div className="sakura" aria-hidden="true">
                <span style={{ left: '5%', animationDuration: '12s' }}>🌸</span>
                <span style={{ left: '20%', animationDuration: '16s', animationDelay: '2s' }}>🌸</span>
                <span style={{ left: '35%', animationDuration: '10s', animationDelay: '4s' }}>🌸</span>
                <span style={{ left: '50%', animationDuration: '14s', animationDelay: '1s' }}>🌸</span>
                <span style={{ left: '65%', animationDuration: '18s', animationDelay: '3s' }}>🌸</span>
                <span style={{ left: '80%', animationDuration: '11s', animationDelay: '5s' }}>🌸</span>
                <span style={{ left: '92%', animationDuration: '15s', animationDelay: '2.5s' }}>🌸</span>
            </div>

            <Header cartCount={cartCount} />

            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/contacts" element={<ContactsPage />} />
                <Route
                    path="/catalog"
                    element={
                        <CatalogPage
                            onAddToCart={handleAddToCart}
                            cart={cart}
                            onUpdateQuantity={handleUpdateQuantity}
                        />
                    }
                />
                <Route path="/catalog/:productId" element={<ProductPage />} />
                <Route path="/order" element={<OrderPage cart={cart} />} />
                <Route
                    path="/cart"
                    element={
                        <CartPage
                            cart={cart}
                            onRemove={handleRemoveFromCart}
                            onUpdateQuantity={handleUpdateQuantity}
                        />
                    }
                />
                <Route path="*" element={<NotFoundPage />} />
            </Routes>

            <ScrollToTop />
            <Toast />
        </div>
    );
}

export default App;