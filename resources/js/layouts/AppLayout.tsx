import { Link, usePage } from '@inertiajs/react';
import { PropsWithChildren, useEffect, useRef, useState } from 'react';
import { getGuestWishlist } from '@/lib/wishlistStorage';
import Footer from '@/components/Footer';
import PremiumCursor from '@/components/PremiumCursor';
import ParticleRaysBg from '@/components/ParticleRaysBg';
import HexGridBg from '@/components/HexGridBg';

const NAV_ITEMS = [
    { href: '/', exact: true, label: 'Home' },
    { href: '/categories', exact: false, label: 'Categories' },
    { href: '/products', exact: false, label: 'Products' },
    { href: '/track', exact: false, label: 'Tracking', alsoMatch: '/orders' },
] as const;

export default function AppLayout({ children }: PropsWithChildren) {
    const pageProps = usePage().props as { auth?: { user?: { name: string } }; cartCount?: number; wishlistCount?: number };
    const { auth, cartCount, wishlistCount = 0 } = pageProps;
    const [guestWishlistCount, setGuestWishlistCount] = useState(0);

    useEffect(() => {
        const update = () => setGuestWishlistCount(getGuestWishlist().length);
        update();
        window.addEventListener('wishlist-updated', update);
        return () => window.removeEventListener('wishlist-updated', update);
    }, []);
    const url = (usePage().url as string) || '';
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const navContainerRef = useRef<HTMLDivElement>(null);
    const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);
    const [pillStyle, setPillStyle] = useState<{ left: number; width: number } | null>(null);

    const isActive = (item: (typeof NAV_ITEMS)[number]) => {
        if (item.exact) return url === item.href || url === '';
        const alsoMatch = 'alsoMatch' in item ? (item as { alsoMatch?: string }).alsoMatch : undefined;
        if (alsoMatch && url.startsWith(alsoMatch)) return true;
        return url.startsWith(item.href);
    };

    const updatePill = () => {
        const container = navContainerRef.current;
        const idx = NAV_ITEMS.findIndex(isActive);
        if (idx < 0 || !container || container.offsetParent === null) {
            setPillStyle(null);
            return;
        }
        const el = linkRefs.current[idx];
        if (!el) return;
        const cr = container.getBoundingClientRect();
        const er = el.getBoundingClientRect();
        setPillStyle({
            left: er.left - cr.left,
            width: er.width,
        });
    };

    useEffect(() => {
        updatePill();
        window.addEventListener('resize', updatePill);
        return () => window.removeEventListener('resize', updatePill);
    }, [url]);

    const navLinkClass = (item: (typeof NAV_ITEMS)[number]) => {
        const active = isActive(item);
        const base = 'px-3.5 py-1 rounded-full text-[13px] font-medium transition flex items-center lg:px-3.5 lg:py-1 py-3 px-5 min-h-[44px] lg:min-h-0 rounded-lg lg:rounded-full hover:bg-white/5';
        return active ? `${base} text-[#c8a97e]` : `${base} text-white/70 hover:text-white`;
    };

    const desktopNavLinks = (
        <>
            {NAV_ITEMS.map((item, i) => (
                <Link
                    key={item.href}
                    ref={(el) => { linkRefs.current[i] = el as HTMLAnchorElement | null; }}
                    href={item.href}
                    className={navLinkClass(item)}
                >
                    {item.label}
                </Link>
            ))}
        </>
    );

    const mobileNavLinks = (
        <>
            {NAV_ITEMS.map((item) => (
                <Link
                    key={item.href}
                    href={item.href}
                    className={navLinkClass(item)}
                    onClick={() => setMobileMenuOpen(false)}
                >
                    {item.label}
                </Link>
            ))}
        </>
    );

    return (
        <div className="min-h-screen bg-[#0d0d0d] text-[#f5f0eb] flex flex-col relative premium-noise">
            <PremiumCursor />
            <ParticleRaysBg />
            <HexGridBg />
            <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 md:px-6 py-2 md:py-2.5 bg-[#0d0d0d]/95 backdrop-blur-md border-b border-white/[0.06]">
                <Link href="/" className="flex items-center shrink-0">
                    <img src="/images/logo.png" alt="Rangla Charkha" className="h-8 md:h-10 w-auto" />
                </Link>

                <div ref={navContainerRef} className="hidden lg:flex relative items-center gap-0.5 bg-white/5 rounded-full px-1.5 py-0.5 border border-white/10">
                    {pillStyle && (
                        <div
                            className="glow-pill absolute top-0.5 bottom-0.5 bg-[rgba(200,169,126,0.2)] rounded-full border border-[rgba(200,169,126,0.2)] transition-all duration-300 ease-out pointer-events-none"
                            style={{ left: pillStyle.left, width: pillStyle.width }}
                        />
                    )}
                    {desktopNavLinks}
                </div>

                <div className="flex items-center gap-1 md:gap-2">
                    {auth?.user ? (
                        <Link href="/dashboard" className="p-2 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition" aria-label="Account">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                        </Link>
                    ) : (
                        <a href="/login" className="min-w-[44px] min-h-[44px] p-2 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition flex items-center justify-center cursor-pointer touch-manipulation" aria-label="Login">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                        </a>
                    )}
                    <Link href="/wishlist" className="relative p-2 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition" aria-label="Wishlist">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
                        {(auth?.user ? wishlistCount : guestWishlistCount) > 0 && (
                            <span className="absolute -top-0.5 -right-0.5 w-4 h-4 md:w-5 md:h-5 rounded-full bg-[#c8a97e] text-black text-[10px] md:text-xs font-bold flex items-center justify-center">
                                {(auth?.user ? wishlistCount : guestWishlistCount) > 9 ? '9+' : (auth?.user ? wishlistCount : guestWishlistCount)}
                            </span>
                        )}
                    </Link>
                    <Link href="/cart" className="relative p-2 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition" aria-label="Cart">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                        {(cartCount ?? 0) > 0 && (
                            <span className="absolute -top-0.5 -right-0.5 w-4 h-4 md:w-5 md:h-5 rounded-full bg-[#c8a97e] text-black text-[10px] md:text-xs font-bold flex items-center justify-center">
                                {(cartCount ?? 0) > 9 ? '9+' : cartCount}
                            </span>
                        )}
                    </Link>

                    <button
                        type="button"
                        onClick={(e) => { e.preventDefault(); e.stopPropagation(); setMobileMenuOpen((v) => !v); }}
                        className="lg:hidden min-w-[44px] min-h-[44px] p-2 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 active:scale-95 transition ml-1 cursor-pointer touch-manipulation"
                        aria-label="Menu"
                        aria-expanded={mobileMenuOpen}
                    >
                        {mobileMenuOpen ? (
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                        ) : (
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
                        )}
                    </button>
                </div>
            </nav>

            {mobileMenuOpen && (
                <div className="fixed inset-0 z-[100] top-0 left-0 right-0 lg:hidden" role="dialog" aria-modal="true" aria-label="Mobile menu">
                    <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)} aria-hidden />
                    <div className="relative pt-14 px-4 pb-6 bg-[#141414] border-b border-white/10 flex flex-col gap-1">
                        <button type="button" onClick={() => setMobileMenuOpen(false)} className="absolute top-4 right-4 p-2 rounded-full hover:bg-white/10 text-white/80" aria-label="Close menu">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                        </button>
                        {mobileNavLinks}
                        {auth?.user ? (
                            <Link href="/dashboard" className="px-5 py-3.5 text-base text-[#c8a97e] hover:bg-white/5 rounded-lg min-h-[44px] flex items-center" onClick={() => setMobileMenuOpen(false)}>Account</Link>
                        ) : (
                            <Link href="/login" className="px-5 py-3.5 text-base text-[#c8a97e] hover:bg-white/5 rounded-lg min-h-[44px] flex items-center" onClick={() => setMobileMenuOpen(false)}>Login / Sign up</Link>
                        )}
                    </div>
                </div>
            )}

            <main className="pt-14 md:pt-16 flex-1">
                <div className="page-entrance">{children}</div>
            </main>
            <Footer />
        </div>
    );
}
