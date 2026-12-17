import { useEffect, useState } from 'react';

function ScrollToTop() {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const onScroll = () => setVisible(window.scrollY > 300);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    if (!visible) return null;

    return (
        <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            style={{
                position: 'fixed',
                bottom: 24,
                right: 24,
                width: 48,
                height: 48,
                borderRadius: '50%',
                border: 'none',
                background: '#d6336c',
                color: '#fff',
                fontSize: 24,
                fontWeight: 700,
                cursor: 'pointer',
                boxShadow: '0 4px 12px rgba(214, 51, 108, 0.4)',
                zIndex: 100,
            }}
            aria-label="Наверх"
        >
            ↑
        </button>
    );
}

export default ScrollToTop;