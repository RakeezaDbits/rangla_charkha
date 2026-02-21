import { Head, Link, router, usePage } from '@inertiajs/react';
import { Suspense, useState, useEffect, useRef, useCallback } from 'react';
import Hero3DScene from '@/components/Hero3DScene';
import Footer from '@/components/Footer';
import PremiumCursor from '@/components/PremiumCursor';
import ParticleRaysBg from '@/components/ParticleRaysBg';
import HexGridBg from '@/components/HexGridBg';
import { usePremiumEffects } from '@/hooks/usePremiumEffects';
import { useToast } from '@/components/Toast';

interface Slide {
    id: number;
    title: string;
    subtitle: string | null;
    description: string | null;
    image: string | null;
    button_text: string;
    button_link: string | null;
    price: string | null;
    tag: string | null;
    product_slug: string | null;
}

interface Product {
    id: number;
    name: string;
    slug: string;
    price: string;
    sale_price: string | null;
    effective_price: number;
    image: string | null;
}

interface Category {
    id: number;
    name: string;
    slug: string;
    description: string | null;
    image: string | null;
    products_count: number;
}

interface Props {
    slides: Slide[];
    categories: Category[];
    featuredProducts: Product[];
    auth?: { user?: { name: string } };
    cartCount?: number;
}

const DEFAULT_SLIDES: Slide[] = [
    {
        id: 0,
        title: 'Traditional\nElegance\nRedefined',
        subtitle: "Kurta & Sharara",
        description: 'Gold-embroidered crimson kurtas that celebrate heritage with every thread.',
        image: '/images/hero/slide-1.png',
        button_text: 'Shop Now',
        button_link: '/products',
        price: '5999',
        tag: 'New Season 2025',
        product_slug: null,
    },
    {
        id: 1,
        title: 'Timeless\nPink\nCollection',
        subtitle: 'Shalwar Kameez',
        description: 'Delicate embroidery meets modern silhouettes. Perfect for every occasion.',
        image: '/images/hero/slide-2.png',
        button_text: 'Discover',
        button_link: '/products',
        price: '7499',
        tag: 'Bestseller',
        product_slug: null,
    },
    {
        id: 2,
        title: 'Fresh\nMint\nFlorals',
        subtitle: 'Summer Edit',
        description: 'Floral-embroidered kurtas for the woman who loves nature and tradition.',
        image: '/images/hero/slide-3.png',
        button_text: 'Shop Collection',
        button_link: '/products',
        price: '6499',
        tag: 'Limited Edition',
        product_slug: null,
    },
];

export default function Home({ slides, categories = [], featuredProducts, auth, cartCount = 0 }: Props) {
    const page = usePage();
    const isHome = page.url === '/' || page.url === '';
    const displaySlides = slides.length > 0 ? slides : DEFAULT_SLIDES;
    const totalSlides = displaySlides.length;
    const [current, setCurrent] = useState(0);
    const [liked, setLiked] = useState(false);
    const [mobileNavOpen, setMobileNavOpen] = useState(false);
    const autoTimerRef = useRef<ReturnType<typeof setTimeout>>();
    const progressIntervalRef = useRef<ReturnType<typeof setInterval>>();
    const progressStartRef = useRef<number>(0);
    const touchStartX = useRef(0);
    const DURATION = 5000;
    const sectionRefs = useRef<(HTMLElement | null)[]>([]);

    useEffect(() => {
        const els = sectionRefs.current.filter(Boolean) as HTMLElement[];
        if (els.length === 0) return;
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) entry.target.classList.add('in-view');
                });
            },
            { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
        );
        els.forEach((el) => observer.observe(el));
        return () => els.forEach((el) => observer.unobserve(el));
    }, [categories.length, featuredProducts.length]);

    const goTo = useCallback(
        (idx: number) => {
            const next = ((idx % totalSlides) + totalSlides) % totalSlides;
            setCurrent(next);

            if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
            const fill = document.getElementById('heroProgressFill');
            if (fill) fill.style.width = '0%';
            progressStartRef.current = Date.now();
            progressIntervalRef.current = setInterval(() => {
                const elapsed = Date.now() - progressStartRef.current;
                const pct = Math.min((elapsed / DURATION) * 100, 100);
                if (fill) fill.style.width = `${pct}%`;
            }, 30);

            if (autoTimerRef.current) clearTimeout(autoTimerRef.current);
            autoTimerRef.current = setTimeout(() => goTo(next + 1), DURATION);
        },
        [totalSlides]
    );

    useEffect(() => {
        goTo(current);
        return () => {
            if (autoTimerRef.current) clearTimeout(autoTimerRef.current);
            if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
        };
    }, []);

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'ArrowRight') goTo(current + 1);
            if (e.key === 'ArrowLeft') goTo(current - 1);
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [current, goTo]);

    const currentSlide = displaySlides[current];
    const priceVal = currentSlide?.price ? parseFloat(String(currentSlide.price)) : 59.99;
    const priceDisplay = Math.floor(priceVal).toString();
    const decPart = (priceVal % 1).toFixed(2);
    const priceDec = decPart.startsWith('0.') ? decPart.slice(1) : '.00';

    usePremiumEffects([categories.length, featuredProducts.length]);

    return (
        <>
            <Head title="Rangla Charkha - Women's Fashion" />
            <div className="min-h-screen bg-[#0d0d0d] text-[#f5f0eb] overflow-y-visible relative premium-noise">
                <PremiumCursor />
                <ParticleRaysBg />
                <HexGridBg />
                {/* Ambient glow blur circles - premium look */}
                <div className="glow-blur-circle glow-blur-circle-gold glow-blur-circle-lg -top-40 -right-32" aria-hidden />
                <div className="glow-blur-circle glow-blur-circle-soft glow-blur-circle-md -bottom-20 left-1/4" aria-hidden />
                <div className="glow-blur-circle glow-blur-circle-gold glow-blur-circle-sm top-1/3 -left-20" aria-hidden />
                <div className="w-full h-[90vh] relative">
                    <Suspense fallback={null}>
                        <Hero3DScene />
                    </Suspense>
                    <div
                        className="w-full h-full overflow-hidden relative"
                        style={{
                            background: 'radial-gradient(ellipse 120% 120% at 50% 50%, rgba(10,10,10,0.88) 0%, rgba(10,10,10,0.5) 55%, rgba(10,10,10,0.15) 80%, transparent 100%)',
                        }}
                    >
                        <div className="absolute inset-0 z-0">
                            {displaySlides.map((slide, i) => (
                                <div
                                    key={slide.id}
                                    className={`hero-slide absolute inset-0 ${i === current ? 'active' : ''}`}
                                >
                                    <img
                                        src={slide.image || ''}
                                        alt={slide.title}
                                        className="hero-slide-img w-full h-full object-cover object-[center_top]"
                                    />
                                    <div
                                        className="absolute inset-0"
                                        style={{
                                            background: `linear-gradient(to right, rgba(5,5,5,0.92) 0%, rgba(5,5,5,0.5) 45%, rgba(5,5,5,0.1) 70%, transparent 100%),
                                                linear-gradient(to top, rgba(5,5,5,0.7) 0%, transparent 50%)`,
                                        }}
                                    />
                                    <div className="absolute inset-0 flex items-center px-12 md:px-[48px] pb-[60px] pt-[100px] z-10 pointer-events-none">
                                        <div className="max-w-[600px] pointer-events-auto">
                                            {slide.tag && (
                                                <div className="hero-label inline-flex items-center gap-2 bg-[rgba(200,169,126,0.1)] border border-[rgba(200,169,126,0.2)] rounded-[20px] px-3 py-1.5 text-[10px] text-[#c8a97e] tracking-wider uppercase font-semibold mb-3">
                                                    {slide.tag}
                                                </div>
                                            )}
                                            <div className="hero-label flex items-center gap-2 text-[#c8a97e] text-[11px] font-semibold tracking-[0.2em] uppercase mb-5">
                                                <span className="w-6 h-px bg-[#c8a97e]" />
                                                {slide.subtitle}
                                            </div>
                                            <h1 className="hero-title hero-title-glow font-serif text-[56px] md:text-[70px] font-light leading-[0.95] text-[#f5f0eb] tracking-tight mb-5 whitespace-pre-line">
                                                {slide.title.replace(/\n/g, '\n')}
                                            </h1>
                                            {slide.description && (
                                                <p className="hero-subtitle text-[13.5px] text-white/45 leading-relaxed max-w-[280px] mb-8">
                                                    {slide.description}
                                                </p>
                                            )}
                                            <div className="hero-cta flex items-center gap-4">
                                                <Link
                                                    href={slide.button_link ?? '/products'}
                                                    className="btn-glow inline-flex items-center gap-2 bg-[#c8a97e] text-[#0a0a0a] px-7 py-3 rounded-[50px] font-semibold text-[13px] tracking-wide hover:-translate-y-0.5 transition-all"
                                                >
                                                    {slide.button_text}
                                                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
                                                        <line x1="5" y1="12" x2="19" y2="12" />
                                                        <polyline points="12 5 19 12 12 19" />
                                                    </svg>
                                                </Link>
                                                <Link
                                                    href={slide.button_link ?? '/products'}
                                                    className="flex items-center gap-1.5 text-white/45 text-[13px] font-medium hover:text-[#f5f0eb] hover:gap-2.5 transition-all"
                                                >
                                                    Explore
                                                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
                                                        <line x1="5" y1="12" x2="19" y2="12" />
                                                        <polyline points="12 5 19 12 12 19" />
                                                    </svg>
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                    <div
                                        className="hero-accent-line absolute bottom-0 left-12 md:left-[48px] h-0.5 bg-gradient-to-r from-[#c8a97e] to-transparent"
                                        style={{ width: i === current ? 120 : 0 }}
                                    />
                                </div>
                            ))}
                        </div>

                        <nav className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-4 md:px-8 py-3 md:py-4 gap-4">
                            <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-transparent pointer-events-none" />
                            <Link href="/" className="flex items-center z-10 shrink-0">
                                <img src="/images/logo.png" alt="Rangla Charkha" className="h-7 md:h-9 w-auto" />
                            </Link>
                            <div className="hidden md:flex mx-auto gap-0.5 bg-white/[0.06] px-1.5 py-0.5 rounded-full border border-white/[0.08] backdrop-blur-xl z-10">
                                <Link href="/" className={`hero-nav-link px-3 py-1 rounded-full text-[12px] font-medium transition ${isHome ? 'text-[#c8a97e] bg-[rgba(200,169,126,0.2)] border border-[rgba(200,169,126,0.2)] glow-pill' : 'text-white/45 hover:text-[#f5f0eb]'}`}>
                                    Home
                                </Link>
                                <Link href="/categories" className="hero-nav-link px-3 py-1 rounded-full text-[12px] font-medium text-white/45 hover:text-[#f5f0eb] transition">
                                    Categories
                                </Link>
                                <Link href="/products" className="hero-nav-link px-3 py-1 rounded-full text-[12px] font-medium text-white/45 hover:text-[#f5f0eb] transition">
                                    Products
                                </Link>
                                <Link href="/track" className="hero-nav-link px-3 py-1 rounded-full text-[12px] font-medium text-white/45 hover:text-[#f5f0eb] transition">
                                    Tracking
                                </Link>
                            </div>
                            <div className="flex items-center gap-1 md:gap-2 z-[50] relative">
                                {auth?.user ? (
                                    <a href="/dashboard" className="hero-nav-icon w-9 h-9 rounded-full bg-white/[0.07] border border-white/[0.08] flex items-center justify-center text-white/45 hover:bg-white/[0.12] hover:text-white transition cursor-pointer">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                                            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                                            <circle cx="12" cy="7" r="4" />
                                        </svg>
                                    </a>
                                ) : (
                                    <a href="/login" className="hero-nav-icon min-w-[44px] min-h-[44px] w-11 h-11 rounded-full bg-white/[0.07] border border-white/[0.08] flex items-center justify-center text-white/45 hover:bg-white/[0.12] hover:text-white transition cursor-pointer touch-manipulation" aria-label="Login">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                                            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                                            <circle cx="12" cy="7" r="4" />
                                        </svg>
                                    </a>
                                )}
                                {auth?.user && (
                                    <Link href="/wishlist" className="hero-nav-icon w-9 h-9 rounded-full bg-white/[0.07] border border-white/[0.08] flex items-center justify-center text-white/45 hover:bg-white/[0.12] hover:text-white transition">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                                            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                                        </svg>
                                    </Link>
                                )}
                                <Link href="/cart" className="hero-nav-icon relative w-9 h-9 rounded-full bg-white/[0.07] border border-white/[0.08] flex items-center justify-center text-white/45 hover:bg-white/[0.12] hover:text-white transition">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                                        <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                                        <line x1="3" y1="6" x2="21" y2="6" />
                                        <path d="M16 10a4 4 0 0 1-8 0" />
                                    </svg>
                                    {cartCount > 0 && (
                                        <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-[#c8a97e] text-[#0a0a0a] text-[8px] font-bold flex items-center justify-center border-2 border-[#0a0a0a]">
                                            {cartCount > 9 ? '9+' : cartCount}
                                        </span>
                                    )}
                                </Link>
                                <button
                                    type="button"
                                    onClick={(e) => { e.preventDefault(); e.stopPropagation(); setMobileNavOpen((v) => !v); }}
                                    className="md:hidden min-w-[44px] min-h-[44px] w-11 h-11 rounded-full bg-white/[0.07] border border-white/[0.08] flex items-center justify-center text-white/45 hover:bg-white/[0.12] active:scale-95 transition cursor-pointer touch-manipulation"
                                    aria-label="Menu"
                                    aria-expanded={mobileNavOpen}
                                >
                                    {mobileNavOpen ? (
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                                    ) : (
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
                                    )}
                                </button>
                            </div>
                        </nav>
                        {mobileNavOpen && (
                            <div className="md:hidden fixed inset-0 z-[100] top-0 left-0 right-0" role="dialog" aria-modal="true" aria-label="Mobile menu">
                                <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setMobileNavOpen(false)} aria-hidden />
                                <div className="relative pt-14 px-4 pb-6 bg-[#141414] border-b border-white/10 flex flex-col gap-1">
                                    <button type="button" onClick={() => setMobileNavOpen(false)} className="absolute top-4 right-4 p-2 rounded-full hover:bg-white/10 text-white/80 min-w-[44px] min-h-[44px] flex items-center justify-center" aria-label="Close menu">
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                                    </button>
                                    <Link href="/" className="px-5 py-3.5 text-base text-white/90 hover:bg-white/5 rounded-lg active:bg-white/10 min-h-[44px] flex items-center" onClick={() => setMobileNavOpen(false)}>Home</Link>
                                    <Link href="/categories" className="px-5 py-3.5 text-base text-white/90 hover:bg-white/5 rounded-lg active:bg-white/10 min-h-[44px] flex items-center" onClick={() => setMobileNavOpen(false)}>Categories</Link>
                                    <Link href="/products" className="px-5 py-3.5 text-base text-white/90 hover:bg-white/5 rounded-lg active:bg-white/10 min-h-[44px] flex items-center" onClick={() => setMobileNavOpen(false)}>Products</Link>
                                    <Link href="/track" className="px-5 py-3.5 text-base text-white/90 hover:bg-white/5 rounded-lg active:bg-white/10 min-h-[44px] flex items-center" onClick={() => setMobileNavOpen(false)}>Tracking</Link>
                                    {auth?.user ? (
                                        <Link href="/dashboard" className="px-5 py-3.5 text-base text-[#c8a97e] hover:bg-white/5 rounded-lg active:bg-white/10 min-h-[44px] flex items-center" onClick={() => setMobileNavOpen(false)}>Account</Link>
                                    ) : (
                                        <Link href="/login" className="px-5 py-3.5 text-base text-[#c8a97e] hover:bg-white/5 rounded-lg active:bg-white/10 min-h-[44px] flex items-center" onClick={() => setMobileNavOpen(false)}>Login / Sign up</Link>
                                    )}
                                </div>
                            </div>
                        )}

                        <div className="absolute inset-0 z-[15] pointer-events-none">
                            <div className="hero-float-actions absolute top-1/2 left-5 -translate-y-1/2 flex flex-col gap-2.5 pointer-events-auto">
                                <button
                                    type="button"
                                    onClick={() => setLiked(!liked)}
                                    className={`hero-float-btn w-[38px] h-[38px] rounded-full border flex items-center justify-center transition ${
                                        liked
                                            ? 'text-[#ff6b8a] border-[rgba(255,107,138,0.3)] bg-[rgba(255,107,138,0.1)]'
                                            : 'bg-white/[0.06] border-white/[0.08] text-white/45 hover:bg-[rgba(200,169,126,0.15)] hover:text-[#c8a97e] hover:border-[rgba(200,169,126,0.2)]'
                                    }`}
                                    title="Wishlist"
                                >
                                    <svg className="w-4 h-4" fill={liked ? '#ff6b8a' : 'none'} stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                                    </svg>
                                </button>
                                <button
                                    type="button"
                                    className="hero-float-btn w-[38px] h-[38px] rounded-full bg-white/[0.06] border border-white/[0.08] text-white/45 hover:bg-[rgba(200,169,126,0.15)] hover:text-[#c8a97e] hover:border-[rgba(200,169,126,0.2)] flex items-center justify-center transition"
                                    title="Share"
                                >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                                        <circle cx="18" cy="5" r="3" />
                                        <circle cx="6" cy="12" r="3" />
                                        <circle cx="18" cy="19" r="3" />
                                        <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
                                        <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
                                    </svg>
                                </button>
                            </div>

                            <div className="hero-thumb-strip absolute right-6 top-1/2 -translate-y-1/2 flex flex-col gap-2.5 pointer-events-auto z-20">
                                {displaySlides.map((slide, i) => (
                                    <button
                                        key={slide.id}
                                        type="button"
                                        onClick={() => goTo(i)}
                                        className={`hero-thumb w-[52px] h-[70px] rounded-[10px] overflow-hidden border-[1.5px] transition-all ${
                                            i === current ? 'border-[#c8a97e] opacity-100 shadow-[0_0_20px_rgba(200,169,126,0.3)]' : 'border-transparent opacity-45 hover:opacity-80 hover:scale-105'
                                        }`}
                                    >
                                        <img src={slide.image || ''} alt="" className="w-full h-full object-cover object-[center_top] brightness-80" />
                                    </button>
                                ))}
                            </div>

                            <div className="absolute bottom-8 left-12 md:left-[48px] flex items-center gap-3 pointer-events-auto">
                                <span className="font-serif text-[13px] text-white/45">
                                    <span className="text-[#f5f0eb] text-xl">{String(current + 1).padStart(2, '0')}</span> / {String(totalSlides).padStart(2, '0')}
                                </span>
                                <div className="w-[120px] h-px bg-white/[0.12] rounded overflow-hidden">
                                    <div id="heroProgressFill" className="h-full bg-[#c8a97e] transition-[width] duration-100 ease-linear" style={{ width: '0%' }} />
                                </div>
                            </div>

                            <div className="hero-dots absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-1.5 pointer-events-auto">
                                {displaySlides.map((_, i) => (
                                    <button
                                        key={i}
                                        type="button"
                                        onClick={() => goTo(i)}
                                        className={`hero-dot h-[3px] rounded-sm transition-all duration-300 ${
                                            i === current ? 'bg-[#c8a97e] w-8' : 'bg-white/20 w-4'
                                        }`}
                                    />
                                ))}
                            </div>

                            <a
                                href="#categories"
                                className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-auto z-20 text-white/50 hover:text-white/80 transition"
                            >
                                <span className="text-[10px] tracking-[0.2em] uppercase">Scroll</span>
                                <div className="w-6 h-9 rounded-full border-2 border-current flex justify-center pt-1.5">
                                    <span className="w-1 h-1.5 rounded-full bg-current opacity-60 animate-bounce" style={{ animationDuration: '1.5s' }} />
                                </div>
                            </a>

                            <div className="absolute bottom-7 right-[130px] flex gap-2 pointer-events-auto">
                                <button
                                    type="button"
                                    onClick={() => goTo(current - 1)}
                                    className="hero-arrow w-10 h-10 rounded-full border border-white/[0.08] bg-white/[0.05] text-white/45 flex items-center justify-center hover:bg-[rgba(200,169,126,0.15)] hover:border-[rgba(200,169,126,0.3)] hover:text-[#c8a97e] hover:scale-105 hover:shadow-[0_0_20px_rgba(200,169,126,0.2)] transition"
                                >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                                        <polyline points="15 18 9 12 15 6" />
                                    </svg>
                                </button>
                                <button
                                    type="button"
                                    onClick={() => goTo(current + 1)}
                                    className="hero-arrow w-10 h-10 rounded-full border border-white/[0.08] bg-white/[0.05] text-white/45 flex items-center justify-center hover:bg-[rgba(200,169,126,0.15)] hover:border-[rgba(200,169,126,0.3)] hover:text-[#c8a97e] hover:scale-105 hover:shadow-[0_0_20px_rgba(200,169,126,0.2)] transition"
                                >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                                        <polyline points="9 18 15 12 9 6" />
                                    </svg>
                                </button>
                            </div>
                        </div>

                        <div className="hero-price-float absolute right-[90px] bottom-20 pointer-events-auto z-20">
                            <div className="box-glow-gold bg-[rgba(8,8,8,0.75)] border border-[rgba(200,169,126,0.2)] rounded-[18px] p-4 backdrop-blur-2xl min-w-[145px]">
                                <div className="text-[10px] text-white/45 tracking-widest uppercase mb-1.5">Starting from</div>
                                <div className="font-serif text-[40px] font-light text-[#f5f0eb] leading-none">
                                    <sup className="text-[18px] text-[#c8a97e] align-super">Rs</sup>
                                    <span>{priceDisplay}</span>
                                    <span className="text-xl text-white/45">{priceDec}</span>
                                </div>
                                <Link
                                    href={
                                        currentSlide?.product_slug
                                            ? `/products/${currentSlide.product_slug}`
                                            : (currentSlide?.button_link ?? '/products')
                                    }
                                    className="btn-glow mt-3.5 w-full bg-[#c8a97e] border-none rounded-[10px] py-2 px-3.5 text-[#0a0a0a] font-sans text-xs font-bold tracking-wide flex items-center justify-center gap-1.5 hover:bg-[#e8c99e] hover:-translate-y-0.5 transition-all"
                                >
                                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
                                        <line x1="12" y1="5" x2="12" y2="19" />
                                        <line x1="5" y1="12" x2="19" y2="12" />
                                    </svg>
                                    {currentSlide?.product_slug ? 'View Product' : 'Shop Now'}
                                </Link>
                            </div>
                        </div>
                    </div>
                    <div
                        className="absolute inset-0 z-[5] touch-pan-y"
                        onTouchStart={(e) => (touchStartX.current = e.touches[0].clientX)}
                        onTouchEnd={(e) => {
                            const dx = e.changedTouches[0].clientX - touchStartX.current;
                            if (Math.abs(dx) > 50) goTo(dx < 0 ? current + 1 : current - 1);
                        }}
                        aria-hidden
                    />
                </div>
            </div>

                <section id="categories" ref={(el) => { sectionRefs.current[0] = el; }} className="py-24 md:py-[100px] px-6 md:px-12 bg-[#0a0a0a] relative overflow-hidden">
                    <div className="premium-glow premium-glow-gold absolute top-1/2 -right-20 w-[280px] h-[280px] -translate-y-1/2 opacity-[0.12]" aria-hidden />
                    <div className="max-w-[1200px] mx-auto relative z-10">
                        <h2 className="section-title font-serif text-4xl font-light text-[#f5f0eb] mb-3 premium-section-reveal">Shop by Category</h2>
                        <p className="text-white/45 text-sm mb-14 premium-section-reveal">Explore our curated collections.</p>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                            {categories.length > 0 ? (
                                categories.map((cat, i) => (
                                    <Link
                                        key={cat.id}
                                        href={`/products?category=${cat.slug}`}
                                        className="premium-cat-card premium-section-reveal block"
                                        style={{ transitionDelay: `${0.05 + i * 0.05}s` }}
                                    >
                                        <div className="premium-cat-card-inner">
                                            <div className="premium-cat-img">
                                                <img src={cat.image || 'https://via.placeholder.com/300'} alt={cat.name} />
                                            </div>
                                            <div className="p-3 pt-3 pb-1 relative z-[6]">
                                                <div className="premium-cat-name">{cat.name}</div>
                                                <div className="premium-cat-count">{cat.products_count} products</div>
                                            </div>
                                        </div>
                                    </Link>
                                ))
                            ) : (
                                <Link href="/categories" className="col-span-2 md:col-span-3 flex flex-col items-center justify-center py-12 rounded-lg border border-white/10 text-white/50 hover:text-[#c8a97e] hover:border-[#c8a97e]/30 transition premium-section-reveal">
                                    <span className="text-sm font-medium">View all categories</span>
                                    <svg className="w-5 h-5 mt-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                                </Link>
                            )}
                        </div>
                        <div className="text-center mt-10 premium-section-reveal">
                            <Link href="/categories" className="premium-view-all">
                                View All Categories
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                            </Link>
                        </div>
                    </div>
                </section>

                <section id="products" ref={(el) => { sectionRefs.current[1] = el; }} className="py-20 px-0 bg-[#141414] relative overflow-hidden">
                    <div className="products-header px-6 md:px-12 pb-12 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 premium-section-reveal">
                        <div>
                            <h2 className="section-title mb-1">Featured Collection</h2>
                            <p className="text-white/45 text-sm">Handpicked pieces for the modern woman.</p>
                        </div>
                        <Link href="/products" className="btn-glow inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#c8a97e] text-[#0a0a0a] text-sm font-semibold hover:bg-[#e8c99e] transition shrink-0">
                            View All Products
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                        </Link>
                    </div>
                    {featuredProducts.length > 0 ? (
                        <div className="premium-products-stage px-6 md:px-12">
                            {featuredProducts.map((product) => (
                                <Link
                                    key={product.id}
                                    href={`/products/${product.slug}`}
                                    className="premium-product-card block"
                                >
                                    <div className="premium-product-card-inner">
                                        <div className="premium-product-img">
                                            <img src={product.image || 'https://via.placeholder.com/500'} alt={product.name} />
                                            {product.sale_price && (
                                                <span className="premium-product-badge">Sale</span>
                                            )}
                                        </div>
                                        <div className="p-4">
                                            <div className="premium-product-name">{product.name}</div>
                                            <div className="premium-product-price">
                                                Rs {product.effective_price.toLocaleString()}
                                                {product.sale_price && product.price && (
                                                    <span className="old">Rs {Number(product.price).toLocaleString()}</span>
                                                )}
                                            </div>
                                            <button
                                                type="button"
                                                onClick={(e) => {
                                                    e.preventDefault();
                                                    router.post('/cart', { product_id: product.id, quantity: 1 }, { preserveScroll: true, onSuccess: () => toast.show('Item added to cart!') });
                                                }}
                                                className="premium-product-action w-full"
                                            >
                                                <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
                                                    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                                                    <line x1="3" y1="6" x2="21" y2="6" />
                                                    <path d="M16 10a4 4 0 0 1-8 0" />
                                                </svg>
                                                Add to Cart
                                            </button>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    ) : (
                        <div className="py-24 text-center text-white/50 text-sm">No featured products yet.</div>
                    )}
                </section>

                {/* Stats Section */}
                <section id="stats" ref={(el) => { sectionRefs.current[2] = el; }} className="py-24 md:py-[100px] px-6 md:px-12 bg-[#0a0a0a] relative overflow-hidden">
                    <div className="premium-glow premium-glow-gold absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] opacity-[0.07]" aria-hidden />
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10 max-w-[1000px] mx-auto relative z-10">
                        <div className="premium-stat-item premium-section-reveal">
                            <div className="premium-stat-num" data-count="5000">0</div>
                            <div className="premium-stat-label">Happy Customers</div>
                        </div>
                        <div className="premium-stat-item premium-section-reveal" style={{ transitionDelay: '0.1s' }}>
                            <div className="premium-stat-num" data-count="200">0</div>
                            <div className="premium-stat-label">Unique Designs</div>
                        </div>
                        <div className="premium-stat-item premium-section-reveal" style={{ transitionDelay: '0.2s' }}>
                            <div className="premium-stat-num" data-count="5">0</div>
                            <div className="premium-stat-label">Years of Trust</div>
                        </div>
                        <div className="premium-stat-item premium-section-reveal col-span-2 md:col-span-1" style={{ transitionDelay: '0.3s' }}>
                            <div className="premium-stat-num">Free</div>
                            <div className="premium-stat-label">Nationwide Delivery</div>
                        </div>
                    </div>
                </section>

                {/* Our Story Section */}
                <section id="story" ref={(el) => { sectionRefs.current[3] = el; }} className="py-24 md:py-[100px] px-6 md:px-12 bg-[#141414] relative overflow-hidden">
                    <div className="premium-glow premium-glow-gold absolute -right-20 bottom-[20%] w-[300px] h-[300px] opacity-[0.1]" aria-hidden />
                    <div className="premium-story-orb" aria-hidden />
                    <div className="max-w-[800px] mx-auto text-center relative z-[2]">
                        <h2 className="section-title mb-6 premium-section-reveal">Our Story</h2>
                        <p className="text-white/60 text-center text-base md:text-lg leading-relaxed mb-10 premium-section-reveal">
                            Rangla Charkha celebrates the rich heritage of Pakistani craftsmanship. Every piece is thoughtfully designed, blending traditional embroidery with contemporary silhouettes. We believe in clothing that tells a story—yours.
                        </p>
                        <div className="flex flex-wrap justify-center gap-6 premium-section-reveal">
                            <span className="flex items-center gap-2 text-white/45 text-sm">
                                <span className="w-8 h-px bg-[#c8a97e]/50" /> Handcrafted
                            </span>
                            <span className="flex items-center gap-2 text-white/45 text-sm">
                                <span className="w-8 h-px bg-[#c8a97e]/50" /> Premium Fabrics
                            </span>
                            <span className="flex items-center gap-2 text-white/45 text-sm">
                                <span className="w-8 h-px bg-[#c8a97e]/50" /> Authentic Heritage
                            </span>
                        </div>
                    </div>
                </section>

                {/* Newsletter Section */}
                <section id="newsletter" ref={(el) => { sectionRefs.current[4] = el; }} className="py-20 px-6 bg-[#0d0d0d] relative overflow-hidden">
                    <div className="glow-blur-circle glow-blur-circle-gold glow-blur-circle-md opacity-35 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" aria-hidden />
                    <div className="container mx-auto max-w-xl relative z-10">
                        <h2 className="section-heading-glow font-serif text-4xl font-light text-[#f5f0eb] mb-4 animate-on-scroll text-center">Stay in the Loop</h2>
                        <p className="text-white/50 text-sm text-center mb-8 animate-on-scroll-child" style={{ transitionDelay: '0.08s' }}>Be the first to know about new collections and exclusive offers.</p>
                        <form className="flex flex-col sm:flex-row gap-3 animate-on-scroll-child" style={{ transitionDelay: '0.15s' }} onSubmit={(e) => e.preventDefault()}>
                            <input
                                type="email"
                                placeholder="Your email address"
                                className="flex-1 px-5 py-3.5 rounded-full bg-white/5 border border-white/10 text-[#f5f0eb] placeholder:text-white/40 focus:outline-none focus:border-[#c8a97e]/50 focus:ring-1 focus:ring-[#c8a97e]/30 transition"
                            />
                            <button type="submit" className="btn-glow px-8 py-3.5 rounded-full bg-[#c8a97e] text-[#0a0a0a] font-semibold text-sm hover:bg-[#e8c99e] transition shrink-0">
                                Subscribe
                            </button>
                        </form>
                    </div>
                </section>

                <section id="contact" ref={(el) => { sectionRefs.current[5] = el; }} className="py-24 md:py-[100px] px-6 md:px-12 bg-[#141414] relative overflow-hidden">
                    <div className="premium-glow premium-glow-soft absolute -left-20 bottom-[25%] w-[250px] h-[250px] opacity-[0.12]" aria-hidden />
                    <div className="max-w-[1200px] mx-auto relative z-10">
                        <h2 className="section-title mb-3 premium-section-reveal">Get in Touch</h2>
                        <p className="text-white/45 text-sm mb-12 premium-section-reveal">Questions? We would love to hear from you.</p>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-[900px]">
                            <div className="premium-contact-item premium-section-reveal">
                                <div className="premium-contact-icon">
                                    <svg width="22" height="22" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                                </div>
                                <div className="font-semibold text-white/90 text-sm">Email</div>
                                <a href="mailto:hello@ranglacharkha.com" className="text-[#c8a97e] text-sm hover:text-[#e8c99e] transition no-underline">hello@ranglacharkha.com</a>
                            </div>
                            <div className="premium-contact-item premium-section-reveal" style={{ transitionDelay: '0.1s' }}>
                                <div className="premium-contact-icon">
                                    <svg width="22" height="22" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                                </div>
                                <div className="font-semibold text-white/90 text-sm">Phone</div>
                                <a href="tel:+923001234567" className="text-[#c8a97e] text-sm hover:text-[#e8c99e] transition no-underline">+92 300 1234567</a>
                            </div>
                            <div className="premium-contact-item premium-section-reveal" style={{ transitionDelay: '0.2s' }}>
                                <div className="premium-contact-icon">
                                    <svg width="22" height="22" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                                </div>
                                <div className="font-semibold text-white/90 text-sm">Address</div>
                                <span className="text-[#c8a97e] text-sm">Lahore, Pakistan</span>
                            </div>
                        </div>
                    </div>
                </section>

                <Footer />
        </>
    );
}
