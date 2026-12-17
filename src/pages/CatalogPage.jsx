import { useEffect, useState } from 'react';
import { getProducts } from '../api/productsApi.js';
import ProductList from '../components/ProductList.jsx';

const CATEGORIES = [
    { value: 'all', label: 'Все товары' },
    { value: 'clothing', label: 'Одежда' },
    { value: 'outerwear', label: 'Верхняя одежда' },
    { value: 'accessories', label: 'Аксессуары' },
    { value: 'toys', label: 'Игрушки' },
];

function CatalogPage({ onAddToCart, cart, onUpdateQuantity }) {
    const [products, setProducts] = useState([]);
    const [query, setQuery] = useState('');
    const [category, setCategory] = useState('all');
    const [sort, setSort] = useState('default');
    const [priceFrom, setPriceFrom] = useState('');
    const [priceTo, setPriceTo] = useState('');

    useEffect(() => {
        setProducts(getProducts());
    }, []);

    const from = priceFrom === '' ? 0 : Number(priceFrom);
    const to = priceTo === '' ? Infinity : Number(priceTo);

    const filtered = products
        .filter((p) => p.title.toLowerCase().includes(query.trim().toLowerCase()))
        .filter((p) => category === 'all' || p.category === category)
        .filter((p) => p.price >= from && p.price <= to)
        .sort((a, b) => {
            if (sort === 'price-asc') return a.price - b.price;
            if (sort === 'price-desc') return b.price - a.price;
            if (sort === 'title-asc') return a.title.localeCompare(b.title);
            return 0;
        });


    return (
        <main className="app-main" style={{ padding: '32px 16px' }}>
            <div className="catalog-layout">
                {/* Левая боковая панель фильтров */}
                <aside className="catalog-filters">
                    <h2>Фильтры</h2>

                    <form className="filters-form" onSubmit={(e) => e.preventDefault()}>
                        <fieldset>
                            <legend>Категория</legend>
                            <ul className="filters-form__list">
                                {CATEGORIES.map((c) => (
                                    <li key={c.value}>
                                        <label>
                                            <input
                                                type="radio"
                                                name="category"
                                                value={c.value}
                                                checked={category === c.value}
                                                onChange={() => setCategory(c.value)}
                                            />{' '}
                                            {c.label}
                                        </label>
                                    </li>
                                ))}
                            </ul>
                        </fieldset>

                        <fieldset>
                            <legend>Цена</legend>
                            <label>
                                От
                                <input
                                    type="number"
                                    value={priceFrom}
                                    onChange={(e) => setPriceFrom(e.target.value)}
                                    placeholder="0"
                                />
                            </label>
                            <label>
                                До
                                <input
                                    type="number"
                                    value={priceTo}
                                    onChange={(e) => setPriceTo(e.target.value)}
                                    placeholder="5000"
                                />
                            </label>
                            <button type="submit" className="button button--primary">
                                Применить
                            </button>
                        </fieldset>
                    </form>
                </aside>

                {/* Правая часть: поиск, сортировка, список */}
                <section className="catalog-products">
                    <h2>Список товаров</h2>

                    <div className="catalog-controls">
                        <div className="catalog-controls__group">
                            <label htmlFor="catalog-search">Поиск товара</label>
                            <input
                                id="catalog-search"
                                className="catalog-controls__input"
                                placeholder="Введите название товара"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                            />
                        </div>

                        <div className="catalog-controls__group">
                            <label htmlFor="category-filter">Категория</label>
                            <select
                                id="category-filter"
                                className="catalog-controls__select"
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                            >
                                {CATEGORIES.map((c) => (
                                    <option key={c.value} value={c.value}>
                                        {c.label}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="catalog-controls__group">
                            <label htmlFor="sort-select">Сортировка</label>
                            <select
                                id="sort-select"
                                className="catalog-controls__select"
                                value={sort}
                                onChange={(e) => setSort(e.target.value)}
                            >
                                <option value="default">По умолчанию</option>
                                <option value="price-asc">Сначала дешевле</option>
                                <option value="price-desc">Сначала дороже</option>
                                <option value="title-asc">По названию (А–Я)</option>
                            </select>
                        </div>
                    </div>

                    <p className="catalog-count">Найдено товаров: {filtered.length}</p>

                    <ProductList
                        products={filtered}
                        onAddToCart={onAddToCart}
                        cart={cart}
                        onUpdateQuantity={onUpdateQuantity}
                    />
                </section>
            </div>
        </main>
    );
}

export default CatalogPage;