import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Box, Button, Paper, Stack, TextField, Typography } from '@mui/material';

function OrderPage({ cart = [] }) {
    const [form, setForm] = useState({
        name: '',
        email: '',
        phone: '',
        topic: '',
        comment: '',
        agree: false,
    });
    const [sent, setSent] = useState(false);
    const [error, setError] = useState('');

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    function handleChange(e) {
        const { name, value, checked, type } = e.target;
        setForm((prev) => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value,
        }));
    }

    function handleSubmit(e) {
        e.preventDefault();
        setError('');

        if (cart.length === 0) return setError('Корзина пуста — добавьте товары перед оформлением');
        if (form.name.trim().length < 2) return setError('Имя должно быть не короче 2 символов');
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) return setError('Введите корректный E-mail');
        if (!/^(\+7|8)\s?\(?\d{3}\)?\s?\d{3}-?\d{2}-?\d{2}$/.test(form.phone.trim())) {
            return setError('Телефон в формате +7 (900) 000-00-00');
        }
        if (!form.agree) return setError('Необходимо согласие на обработку данных');

        setSent(true);
    }

    // Конфетти после успешной отправки
    useEffect(() => {
        if (!sent) return;
        const emojis = ['🎀', '🌸', '💖', '🎉', '✨'];
        const elements = [];

        for (let i = 0; i < 30; i++) {
            const el = document.createElement('div');
            el.textContent = emojis[i % emojis.length];
            el.style.position = 'fixed';
            el.style.left = Math.random() * 100 + 'vw';
            el.style.top = '-30px';
            el.style.fontSize = 20 + Math.random() * 14 + 'px';
            el.style.animation = `fall ${2 + Math.random() * 2}s linear forwards`;
            el.style.zIndex = 9999;
            el.style.pointerEvents = 'none';
            document.body.appendChild(el);
            elements.push(el);
        }

        const timer = setTimeout(() => {
            elements.forEach((el) => el.remove());
        }, 4000);

        return () => {
            clearTimeout(timer);
            elements.forEach((el) => el.remove());
        };
    }, [sent]);

    return (
        <main className="app-main" style={{ padding: '48px 16px' }}>
            <Paper
                elevation={6}
                sx={{
                    maxWidth: 1000,
                    width: '100%',
                    mx: 'auto',
                    p: { xs: 4, md: 7 },
                    borderRadius: 6,
                    border: '2px solid #e8a5c0',
                    background: 'linear-gradient(135deg, #ffffff 0%, #ffe3ee 100%)',
                    boxShadow: '0 12px 40px rgba(214, 51, 108, 0.18)',
                }}
            >
                <Typography variant="h3" fontWeight="800" sx={{ color: '#a61e4d', mb: 1, fontSize: { xs: 28, md: 42 } }}>
                    Оформление заявки 🐰
                </Typography>
                <Typography sx={{ color: '#7a5c68', mb: 3 }}>
                    Заполните форму, и мы свяжемся с вами для подтверждения заказа.
                </Typography>

                {/* Что заказываем */}
                <Box sx={{ mb: 4 }}>
                    <Typography variant="h6" fontWeight="800" sx={{ color: '#a61e4d', mb: 2 }}>
                        Ваш заказ
                    </Typography>

                    {cart.length === 0 ? (
                        <Box sx={{ p: 2, borderRadius: 2, background: '#fff5f8', color: '#7a5c68' }}>
                            Корзина пуста.{' '}
                            <Link to="/catalog" style={{ color: '#d6336c', fontWeight: 700 }}>
                                Перейти в каталог
                            </Link>
                        </Box>
                    ) : (
                        <Stack spacing={1.5}>
                            {cart.map((item) => (
                                <Box
                                    key={item.id}
                                    sx={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 2,
                                        p: 1.5,
                                        borderRadius: 2,
                                        background: '#ffffff',
                                        border: '1px solid #f3d6e0',
                                    }}
                                >
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        style={{ width: 56, height: 56, objectFit: 'cover', borderRadius: 8, background: '#fdf0f5' }}
                                    />
                                    <Box sx={{ flex: 1 }}>
                                        <Typography fontWeight="700" sx={{ color: '#2b1b22', fontSize: 15 }}>
                                            {item.title}
                                        </Typography>
                                        <Typography sx={{ color: '#7a5c68', fontSize: 13 }}>
                                            {item.price.toLocaleString('ru-RU')} руб. × {item.quantity}
                                        </Typography>
                                    </Box>
                                    <Typography fontWeight="800" sx={{ color: '#d6336c' }}>
                                        {(item.price * item.quantity).toLocaleString('ru-RU')} руб.
                                    </Typography>
                                </Box>
                            ))}

                            <Box
                                sx={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    pt: 1.5,
                                    borderTop: '1px dashed #e8a5c0',
                                }}
                            >
                                <Typography fontWeight="700">Итого:</Typography>
                                <Typography fontWeight="800" sx={{ color: '#a61e4d' }}>
                                    {total.toLocaleString('ru-RU')} руб.
                                </Typography>
                            </Box>
                        </Stack>
                    )}
                </Box>

                {sent ? (
                    <Box sx={{ p: 3, borderRadius: 3, background: '#ebfbee', color: '#2f9e44', fontWeight: 700 }}>
                        ✅ Спасибо! Ваша заявка отправлена. Мы скоро свяжемся с вами.
                    </Box>
                ) : (
                    <Box component="form" onSubmit={handleSubmit}>
                        <Stack spacing={2.5}>
                            <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
                                <TextField
                                    label="Имя"
                                    name="name"
                                    value={form.name}
                                    onChange={handleChange}
                                    fullWidth
                                    required
                                    size="medium"
                                    sx={{ '& .MuiInputBase-root': { fontSize: 16, minHeight: 52 } }}
                                />
                                <TextField
                                    label="E-mail"
                                    name="email"
                                    type="email"
                                    value={form.email}
                                    onChange={handleChange}
                                    fullWidth
                                    required
                                    size="medium"
                                    sx={{ '& .MuiInputBase-root': { fontSize: 16, minHeight: 52 } }}
                                />
                            </Stack>

                            <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
                                <TextField
                                    label="Телефон"
                                    name="phone"
                                    value={form.phone}
                                    onChange={handleChange}
                                    fullWidth
                                    placeholder="+7 (900) 000-00-00"
                                    required
                                    size="medium"
                                    sx={{ '& .MuiInputBase-root': { fontSize: 16, minHeight: 52 } }}
                                />
                                <TextField
                                    label="Тема заявки"
                                    name="topic"
                                    value={form.topic}
                                    onChange={handleChange}
                                    fullWidth
                                    size="medium"
                                    sx={{ '& .MuiInputBase-root': { fontSize: 16, minHeight: 52 } }}
                                />
                            </Stack>

                            <TextField
                                label="Комментарий"
                                name="comment"
                                value={form.comment}
                                onChange={handleChange}
                                multiline
                                minRows={3}
                                fullWidth
                            />

                            <label style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#7a5c68' }}>
                                <input type="checkbox" name="agree" checked={form.agree} onChange={handleChange} />
                                Я согласен на обработку данных
                            </label>

                            {error && (
                                <Box sx={{ p: 1.5, borderRadius: 2, background: '#fde8ef', color: '#c2255c', fontWeight: 600 }}>
                                    ⚠️ {error}
                                </Box>
                            )}

                            <Button
                                type="submit"
                                variant="contained"
                                sx={{
                                    alignSelf: 'flex-start',
                                    px: 4,
                                    py: 1.4,
                                    borderRadius: 2,
                                    fontWeight: 700,
                                    textTransform: 'none',
                                    backgroundColor: '#d6336c',
                                    '&:hover': { backgroundColor: '#a61e4d' },
                                }}
                            >
                                Отправить заявку
                            </Button>
                        </Stack>
                    </Box>
                )}
            </Paper>
        </main>
    );
}

export default OrderPage;