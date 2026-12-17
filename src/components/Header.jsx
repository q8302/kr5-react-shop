import { Link, useLocation } from 'react-router-dom';

function Header({ cartCount = 0 }) {
    const location = useLocation();

    const isActive = (path) => {
        if (path === '/') return location.pathname === '/';
        return location.pathname === path || location.pathname.startsWith(path + '/');
    };

    return (
        <header className="site-header">
            <div className="site-header__inner">
                <div>
                    <Link className="site-header__logo" to="/">Zyza Shop 🐰</Link>
                    <p className="site-header__tagline">Одежда, в которой хочется жить</p>
                </div>

                <nav className="site-nav" aria-label="Основная навигация">
                    <ul className="site-nav__list">
                        <li><Link className={`site-nav__link ${isActive('/') ? 'site-nav__link--active' : ''}`} to="/">Главная</Link></li>
                        <li><Link className={`site-nav__link ${isActive('/catalog') ? 'site-nav__link--active' : ''}`} to="/catalog">Каталог</Link></li>
                        <li><Link className={`site-nav__link ${isActive('/order') ? 'site-nav__link--active' : ''}`} to="/order">Заявка</Link></li>
                        <li><Link className={`site-nav__link ${isActive('/contacts') ? 'site-nav__link--active' : ''}`} to="/contacts">Контакты</Link></li>
                    </ul>
                </nav>

                <Link className="cart-counter" to="/cart">
                    🛒 Корзина <span className="cart-counter__count">{cartCount}</span>
                </Link>
            </div>
        </header>
    );
}

export default Header;