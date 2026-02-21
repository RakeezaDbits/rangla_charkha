import { Link, usePage } from '@inertiajs/react';

const BOTTOM_ITEMS = [
    { href: '/', exact: true, label: 'Home', icon: HomeIcon },
    { href: '/categories', exact: false, label: 'Categories', icon: CategoriesIcon },
    { href: '/products', exact: false, label: 'Products', icon: ProductsIcon },
    { href: '/cart', exact: false, label: 'Cart', icon: CartIcon, badgeKey: 'cartCount' },
    { href: '/dashboard', label: 'Account', icon: AccountIcon, accountLink: true },
] as const;

function HomeIcon({ active }: { active: boolean }) {
    return (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
    );
}

function CategoriesIcon({ active }: { active: boolean }) {
    return (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
        </svg>
    );
}

function ProductsIcon({ active }: { active: boolean }) {
    return (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
    );
}

function CartIcon({ active }: { active: boolean }) {
    return (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
    );
}

function AccountIcon({ active }: { active: boolean }) {
    return (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
    );
}

interface MobileBottomBarProps {
    cartCount?: number;
    auth?: { user?: { name: string } };
}

export default function MobileBottomBar({ cartCount = 0, auth }: MobileBottomBarProps) {
    const url = (usePage().url as string) || '';

    const getAccountHref = () => (auth?.user ? '/dashboard' : '/login');

    const isActive = (item: (typeof BOTTOM_ITEMS)[number]) => {
        if (item.href === '/') return url === '/' || url === '';
        if ('accountLink' in item && item.accountLink) {
            return auth?.user ? url.startsWith('/dashboard') : url.startsWith('/login');
        }
        return url.startsWith(item.href);
    };

    return (
        <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 flex items-center justify-around py-2 px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] bg-[#0d0d0d]/98 backdrop-blur-xl border-t border-white/[0.08]">
            {BOTTOM_ITEMS.map((item) => {
                const active = isActive(item);
                const badge = 'badgeKey' in item && item.badgeKey === 'cartCount' ? cartCount : 0;
                const href = 'accountLink' in item && item.accountLink ? getAccountHref() : item.href;

                return (
                    <Link
                        key={item.label + item.href}
                        href={href}
                        className={`flex flex-col items-center justify-center gap-1 min-w-[64px] py-2 rounded-xl transition-colors ${
                            active ? 'text-[#d4a84b]' : 'text-white/50 hover:text-white/80'
                        }`}
                        aria-label={item.label}
                        aria-current={active ? 'page' : undefined}
                    >
                        <span className="relative">
                            <item.icon active={active} />
                            {badge > 0 && (
                                <span className="absolute -top-2 -right-2 min-w-[18px] h-[18px] px-1 rounded-full bg-[#d4a84b] text-[#0a0a0a] text-[10px] font-bold flex items-center justify-center">
                                    {badge > 9 ? '9+' : badge}
                                </span>
                            )}
                        </span>
                        <span className="text-[10px] font-medium">{item.label}</span>
                    </Link>
                );
            })}
        </nav>
    );
}
