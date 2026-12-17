import { Box, Button, Paper, Stack, Typography } from '@mui/material';
import { Link } from 'react-router-dom';

function HomePage() {
    return (
        <main className="app-main" style={{ padding: '48px 16px' }}>
            {/* Hero-карточка */}
            <Paper
                elevation={6}
                sx={{
                    maxWidth: 860,
                    mx: 'auto',
                    p: { xs: 4, md: 7 },
                    textAlign: 'center',
                    borderRadius: 6,
                    border: '2px solid #e8a5c0',
                    background: 'linear-gradient(135deg, #ffffff 0%, #ffe3ee 100%)',
                    boxShadow: '0 12px 40px rgba(214, 51, 108, 0.18)',
                }}
            >
                <Typography variant="h2" fontWeight="800" sx={{ fontSize: { xs: 36, md: 54 }, color: '#a61e4d', mb: 2 }}>
                    Zyza Shop 🐰
                </Typography>

                <Typography sx={{ fontSize: { xs: 16, md: 20 }, color: '#7a5c68', mb: 4, maxWidth: 600, mx: 'auto' }}>
                    Одежда и аксессуары для тех, кто любит уют и стиль.
                </Typography>

                <Box
                    sx={{
                        display: 'flex',
                        flexDirection: { xs: 'column', sm: 'row' },
                        gap: 2,
                        justifyContent: 'center',
                        alignItems: 'center',
                        mt: 3,
                    }}
                >
                    <Button
                        component={Link}
                        to="/catalog"
                        variant="contained"
                        size="large"
                        sx={{
                            px: 5,
                            py: 1.6,
                            fontSize: 18,
                            fontWeight: 700,
                            textTransform: 'none',
                            borderRadius: 3,
                            backgroundColor: '#d6336c',
                            '&:hover': { backgroundColor: '#a61e4d' },
                        }}
                    >
                        Перейти в каталог
                    </Button>

                    <Button
                        component={Link}
                        to="/order"
                        variant="outlined"
                        size="large"
                        sx={{
                            px: 5,
                            py: 1.6,
                            fontSize: 18,
                            fontWeight: 700,
                            textTransform: 'none',
                            borderRadius: 3,
                            borderColor: '#d6336c',
                            borderWidth: 2,
                            color: '#d6336c',
                            '&:hover': { borderColor: '#a61e4d', backgroundColor: '#ffe3ee' },
                        }}
                    >
                        Оставить заявку
                    </Button>
                </Box>
            </Paper>

            {/* О нас — в карточке */}
            <Paper
                elevation={0}
                sx={{
                    maxWidth: 1000,
                    mx: 'auto',
                    mt: 8,
                    p: { xs: 4, md: 6 },
                    borderRadius: 6,
                    border: '2px solid #f3d6e0',
                    background: 'rgba(255,255,255,0.85)',
                    backdropFilter: 'blur(8px)',
                    boxShadow: '0 10px 30px rgba(214, 51, 108, 0.1)',
                }}
            >
                <Typography
                    variant="h3"
                    fontWeight="800"
                    sx={{ color: '#a61e4d', textAlign: 'center', mb: 2, fontSize: { xs: 28, md: 40 } }}
                >
                    О нас
                </Typography>

                <Typography
                    sx={{
                        color: '#7a5c68',
                        fontSize: { xs: 16, md: 18 },
                        lineHeight: 1.8,
                        textAlign: 'center',
                        maxWidth: 760,
                        mx: 'auto',
                    }}
                >
                    Zyza Shop — это небольшой магазин одежды и аксессуаров, созданный с любовью к деталям.
                    Мы выбираем вещи, которые хочется носить каждый день: мягкие ткани, удобные фасоны,
                    аккуратные детали. Наша цель — чтобы вы чувствовали себя уютно и уверенно в любой ситуации.
                </Typography>
            </Paper>

            {/* Почему выбирают нас */}
            <Box sx={{ maxWidth: 1100, mx: 'auto', mt: 8 }}>
                <Typography variant="h4" fontWeight="800" sx={{ color: '#a61e4d', textAlign: 'center', mb: 4 }}>
                    Почему выбирают Zyza Shop
                </Typography>

                <Stack direction={{ xs: 'column', md: 'row' }} spacing={3} sx={{ justifyContent: 'center' }}>
                    {[
                        { icon: '👗', title: 'Удобные фасоны', text: 'Одежда, которая садится по фигуре и не стесняет движений.' },
                        { icon: '🚚', title: 'Быстрая доставка', text: 'Отправим заказ в день оформления.' },
                        { icon: '💝', title: 'Забота о клиенте', text: 'Поможем подобрать размер и ответим на все вопросы.' },
                    ].map((item) => (
                        <Paper
                            key={item.title}
                            elevation={0}
                            sx={{
                                flex: 1,
                                p: 3,
                                textAlign: 'center',
                                borderRadius: 4,
                                border: '2px solid #e8a5c0',
                                backgroundColor: '#ffffff',
                                transition: 'transform .2s ease, box-shadow .2s ease',
                                '&:hover': {
                                    transform: 'translateY(-4px)',
                                    boxShadow: '0 12px 30px rgba(214, 51, 108, 0.15)',
                                },
                            }}
                        >
                            <Typography sx={{ fontSize: 40, mb: 1 }}>{item.icon}</Typography>
                            <Typography variant="h6" fontWeight="800" sx={{ color: '#a61e4d' }}>
                                {item.title}
                            </Typography>
                            <Typography sx={{ color: '#7a5c68', mt: 1, fontSize: 14 }}>
                                {item.text}
                            </Typography>
                        </Paper>
                    ))}
                </Stack>
            </Box>

            {/* Призыв к действию внизу */}
            <Box sx={{ textAlign: 'center', mt: 8, mb: 4 }}>
                <Typography variant="h5" fontWeight="700" sx={{ color: '#a61e4d', mb: 2 }}>
                    Готовы обновить гардероб?
                </Typography>

                <Button
                    component={Link}
                    to="/catalog"
                    variant="contained"
                    size="large"
                    sx={{
                        px: 6,
                        py: 1.6,
                        fontSize: 18,
                        fontWeight: 700,
                        textTransform: 'none',
                        borderRadius: 3,
                        backgroundColor: '#d6336c',
                        '&:hover': { backgroundColor: '#a61e4d' },
                    }}
                >
                    Смотреть каталог
                </Button>
            </Box>
        </main>
    );
}

export default HomePage;