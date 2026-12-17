import { useEffect, useState } from 'react';

export default function Toast() {
    const [messages, setMessages] = useState([]);

    useEffect(() => {
        function handleToast(e) {
            const id = Date.now() + Math.random();
            setMessages((prev) => [...prev, { id, text: e.detail }]);
            setTimeout(() => {
                setMessages((prev) => prev.filter((m) => m.id !== id));
            }, 2200);
        }
        window.addEventListener('zyza-toast', handleToast);
        return () => window.removeEventListener('zyza-toast', handleToast);
    }, []);

    if (messages.length === 0) return null;

    return (
        <div
            style={{
                position: 'fixed',
                top: 20,
                right: 20,
                zIndex: 9999,
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
            }}
        >
            {messages.map((m) => (
                <div
                    key={m.id}
                    style={{
                        background: '#d6336c',
                        color: '#fff',
                        padding: '12px 20px',
                        borderRadius: 12,
                        boxShadow: '0 8px 24px rgba(214, 51, 108, 0.35)',
                        fontWeight: 700,
                        fontSize: 14,
                    }}
                >
                    {m.text}
                </div>
            ))}
        </div>
    );
}