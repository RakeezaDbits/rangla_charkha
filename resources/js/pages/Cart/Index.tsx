import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';
import AppLayout from '../../layouts/AppLayout';

export default function CartIndex({ items, total }: { items: { id: string; product: { name: string; slug: string; image: string | null; effective_price: number }; quantity: number; subtotal: number }[]; total: number }) {
    const [updating, setUpdating] = useState<string | null>(null);
    const updateQty = (id: string, q: number) => {
        setUpdating(id);
        router.patch('/cart', { id, quantity: q }, { preserveScroll: true, onFinish: () => setUpdating(null) });
    };
    const remove = (id: string) => router.delete(`/cart/${id}`, { preserveScroll: true });
    return (
        <AppLayout>
            <Head title="Cart - Rangla Charkha" />
            <div className="max-w-4xl mx-auto px-6 py-16">
                <h1 className="font-['Cormorant_Garamond'] text-4xl font-light mb-10 animate-fade-in-up">Shopping Cart</h1>
                {items.length === 0 ? (
                    <p className="text-white/60">Your cart is empty.</p>
                ) : (
                    <div className="space-y-6">
                        {items.map((item) => (
                            <div key={item.id} className="flex gap-6 p-4 rounded-lg bg-white/5 border border-white/10">
                                <img src={item.product.image || ''} alt="" className="w-24 h-32 object-cover rounded" />
                                <div className="flex-1">
                                    <Link href={`/products/${item.product.slug}`} className="font-medium hover:text-[#c8a97e]">{item.product.name}</Link>
                                    <p className="text-[#c8a97e] mt-1">Rs {item.subtotal.toLocaleString()}</p>
                                    <div className="flex items-center gap-4 mt-2">
                                        <div className="flex border border-white/20 rounded">
                                            <button onClick={() => updateQty(item.id, Math.max(0, item.quantity - 1))} type="button" className="px-3 py-1" disabled={!!updating}>−</button>
                                            <span className="px-4 py-1">{item.quantity}</span>
                                            <button onClick={() => updateQty(item.id, item.quantity + 1)} type="button" className="px-3 py-1" disabled={!!updating}>+</button>
                                        </div>
                                        <button onClick={() => remove(item.id)} type="button" className="text-red-400 text-sm">Remove</button>
                                    </div>
                                </div>
                            </div>
                        ))}
                        <div className="text-right text-xl pt-6">Total: Rs {total.toLocaleString()}</div>
                        <Link href="/checkout" className="inline-block bg-[#c8a97e] text-black px-8 py-3 rounded-full font-semibold hover:bg-[#e8c99e]">Proceed to Checkout</Link>
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
