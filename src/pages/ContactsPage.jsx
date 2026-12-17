import { Box, Button, Paper, Stack, TextField, Typography } from '@mui/material';
import { useState } from 'react';

const CARDS = [
    {
        icon: '📞',
        title: 'Телефон',
        subtitle: 'Ежедневно с 10:00 до 20:00',
        value: '+7 (900) 000-00-00',
        href: 'tel:+79000000000',
    },
    {
        icon: '✉️',
        title: 'E-mail',
        subtitle: 'Ответим в течение дня',
        value: 'info@zyzashop.ru',
        href: 'mailto:info@zyzashop.ru',
    },
    {
        icon: '📍',
        title: 'Наш офис',
        subtitle: 'Приходите в гости!',
        value: 'г. Москва, ул. Модная, д. 10',
        href: 'https://yandex.ru/maps/?text=Москва, ул. Модная, 10',
    },
];

function ContactsPage() {
    const [form, setForm] = useState({ name: '', email: '', phone: '', question: '' });
    const [sent, setSent] = useState(false);

    function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    function handleSubmit(e) {
        e.preventDefault();
        setSent(true);
    }

    return (
        <main className="app-main" style={{ padding: '48px 16px' }}>
            <Box sx={{ textAlign: 'center', mb: 5 }}>
                <Typography variant="h3" fontWeight="800" sx={{ color: '#a61e4d', mb: 1, fontSize: { xs: 28, md: 40 } }}>
                    Свяжитесь с нами
                </Typography>
                <Typography sx={{ color: '#7a5c68', fontSize: 16 }}>
                    Мы всегда рады ответить на ваши вопросы, помочь с выбором размера или оформить доставку. Выберите удобный способ связи!
                </Typography>
            </Box>

            <Stack direction={{ xs: 'column', md: 'row' }} spacing={3} justifyContent="center" sx={{ maxWidth: 1100, mx: 'auto', mb: 6 }}>
                {CARDS.map((card) => (
                    <Paper
                        key={card.title}
                        elevation={0}
                        component="a"
                        href={card.href}
                        target={card.href.startsWith('http') ? '_blank' : undefined}
                        rel="noopener noreferrer"
                        sx={{
                            flex: 1,
                            p: 4,
                            textAlign: 'center',
                            textDecoration: 'none',
                            borderRadius: 4,
                            border: '2px solid #e8a5c0',
                            background: '#ffffff',
                            transition: 'transform .2s ease, box-shadow .2s ease',
                            '&:hover': { transform: 'translateY(-4px)', boxShadow: '0 12px 30px rgba(214, 51, 108, 0.15)' },
                        }}
                    >
                        <Typography sx={{ fontSize: 40, mb: 1 }}>{card.icon}</Typography>
                        <Typography variant="h6" fontWeight="800" sx={{ color: '#a61e4d' }}>
                            {card.title}
                        </Typography>
                        <Typography sx={{ color: '#7a5c68', fontSize: 14, mt: 1 }}>{card.subtitle}</Typography>
                        <Typography fontWeight="700" sx={{ color: '#d6336c', mt: 1.5, fontSize: 16 }}>
                            {card.value}
                        </Typography>
                    </Paper>
                ))}
            </Stack>

            <Paper
                elevation={6}
                sx={{
                    maxWidth: 900,
                    mx: 'auto',
                    p: { xs: 4, md: 6 },
                    borderRadius: 6,
                    border: '2px solid #e8a5c0',
                    background: 'linear-gradient(135deg, #ffffff 0%, #ffe3ee 100%)',
                    boxShadow: '0 12px 40px rgba(214, 51, 108, 0.15)',
                }}
            >
                <Typography variant="h5" fontWeight="800" sx={{ color: '#a61e4d', textAlign: 'center', mb: 1 }}>
                    Нужна консультация?
                </Typography>
                <Typography sx={{ color: '#7a5c68', textAlign: 'center', mb: 3, fontSize: 14 }}>
                    Оставьте свои контакты, и мы поможем подобрать размер, расскажем о доставке или ответим на любые вопросы.
                </Typography>

                {sent ? (
                    <Box sx={{ p: 2, borderRadius: 2, background: '#ebfbee', color: '#2f9e44', textAlign: 'center', fontWeight: 700 }}>
                        ✅ Спасибо! Мы свяжемся с вами в ближайшее время.
                    </Box>
                ) : (
                    <Box component="form" onSubmit={handleSubmit}>
                        <Stack spacing={2}>
                            <TextField label="Ваше имя" name="name" value={form.name} onChange={handleChange} fullWidth size="medium" />
                            <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
                                <TextField label="E-mail" name="email" value={form.email} onChange={handleChange} fullWidth size="medium" />
                                <TextField label="Телефон" name="phone" value={form.phone} onChange={handleChange} fullWidth size="medium" />
                            </Stack>
                            <TextField
                                label="Ваш вопрос"
                                name="question"
                                value={form.question}
                                onChange={handleChange}
                                multiline
                                minRows={3}
                                fullWidth
                            />
                            <Button
                                type="submit"
                                variant="contained"
                                sx={{
                                    alignSelf: 'center',
                                    px: 5,
                                    py: 1.4,
                                    fontWeight: 700,
                                    textTransform: 'none',
                                    borderRadius: 2,
                                    backgroundColor: '#d6336c',
                                    '&:hover': { backgroundColor: '#a61e4d' },
                                }}
                            >
                                Отправить вопрос
                            </Button>
                        </Stack>
                    </Box>
                )}
            </Paper>
        </main>
    );
}

export default ContactsPage;