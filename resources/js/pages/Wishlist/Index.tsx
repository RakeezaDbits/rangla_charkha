import { Head, usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import AppLayout from '@/layouts/AppLayout';
import ProductCard from '@/components/ProductCard';
import { getGuestWishlist } from '@/lib/wishlistStorage';

interface Props {
    items: { id: number; product: { id: number; name: string; slug: string; effective_price: number; image: string | null } }[];
}

export default function WishlistIndex({ items: serverItems }: Props) {
    const { auth } = usePage().props as { auth?: { user?: unknown } };
    const [guestItems, setGuestItems] = useState<Props['items']>([]);

    useEffect(() => {
        if (!auth?.user) {
            setGuestItems(getGuestWishlist().map((p) => ({ id: p.id, product: p })));
        }
    }, [auth?.user]);

    useEffect(() => {
        const handler = () => {
            const list = getGuestWishlist();
            setGuestItems(list.map((p) => ({ id: p.id, product: p })));
        };
        window.addEventListener('wishlist-updated', handler);
        return () => window.removeEventListener('wishlist-updated', handler);
    }, []);

    const items = auth?.user ? serverItems : guestItems;

    return (
        <AppLayout>
            <Head title="Wishlist - Rangla Charkha" />
            <div className="container mx-auto px-4 sm:px-6 py-12 md:py-16">
                <h1 className="font-serif text-3xl sm:text-4xl font-light text-[#f5f0eb] mb-10 animate-fade-in-up">Wishlist</h1>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                    {items.map((item) => (
                        <ProductCard key={item.product.id} product={item.product} initialWishlisted />
                    ))}
                </div>
                {items.length === 0 && (
                    <p className="text-white/50 text-center py-16">Your wishlist is empty.</p>
                )}
            </div>
        </AppLayout>
    );
}
