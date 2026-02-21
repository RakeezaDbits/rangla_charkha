import { Link } from '@inertiajs/react';

const FOOTER_COLUMNS = [
    {
        title: 'Brand',
        links: [
            { href: '/', label: 'Rangla Charkha' },
            { href: '/products', label: 'Shop All' },
            { href: '/categories', label: 'Collections' },
        ],
        isBrand: true,
    },
    {
        title: 'Shop',
        links: [
            { href: '/products', label: 'Products' },
            { href: '/categories', label: 'Categories' },
            { href: '/products?new=1', label: 'New Arrivals' },
        ],
    },
    {
        title: 'Support',
        links: [
            { href: '/track', label: 'Track Order' },
            { href: '/cart', label: 'Cart' },
            { href: '/#contact', label: 'Contact Us' },
        ],
    },
    {
        title: 'Connect',
        links: [
            { href: '#', label: 'Instagram' },
            { href: '#', label: 'Facebook' },
        ],
        isSocial: true,
    },
] as const;

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="py-12 md:py-16 px-4 md:px-6 bg-[#0a0a0a] border-t border-white/[0.06] mt-auto">
            <div className="container mx-auto max-w-7xl">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10 lg:gap-12">
                    {FOOTER_COLUMNS.map((col) => (
                        <div key={col.title} className="animate-fade-in-up">
                            {col.isBrand ? (
                                <div className="sm:col-span-2 lg:col-span-1">
                                    <Link href="/" className="inline-block mb-4">
                                        <img src="/images/logo.png" alt="Rangla Charkha" className="h-14 md:h-16 w-auto opacity-90" />
                                    </Link>
                                    <p className="text-white/45 text-sm leading-relaxed max-w-[200px]">
                                        Traditional elegance redefined. Handcrafted women&apos;s fashion.
                                    </p>
                                </div>
                            ) : (
                                <div>
                                    <h3 className="text-[#c8a97e] font-semibold text-xs uppercase tracking-widest mb-4">
                                        {col.title}
                                    </h3>
                                    <ul className="space-y-2.5">
                                        {col.links.map((link) =>
                                            col.isSocial ? (
                                                <li key={link.label}>
                                                    <a
                                                        href={link.href}
                                                        className="text-white/50 text-sm hover:text-[#c8a97e] transition-colors"
                                                        aria-label={link.label}
                                                    >
                                                        {link.label}
                                                    </a>
                                                </li>
                                            ) : (
                                                <li key={link.label}>
                                                    <Link
                                                        href={link.href}
                                                        className="text-white/50 text-sm hover:text-[#c8a97e] transition-colors"
                                                    >
                                                        {link.label}
                                                    </Link>
                                                </li>
                                            )
                                        )}
                                    </ul>
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                <div className="mt-12 md:mt-16 pt-8 border-t border-white/[0.06] flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-white/40 text-xs">
                        © {currentYear} Rangla Charkha. All rights reserved.
                    </p>
                    <div className="flex items-center gap-6">
                        <a
                            href="#"
                            className="text-white/40 hover:text-[#c8a97e] transition p-1 rounded"
                            aria-label="Instagram"
                        >
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                            </svg>
                        </a>
                        <a
                            href="#"
                            className="text-white/40 hover:text-[#c8a97e] transition p-1 rounded"
                            aria-label="Facebook"
                        >
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                            </svg>
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
