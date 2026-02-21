import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';
import AppLayout from '../../layouts/AppLayout';
import ProductCard from '@/components/ProductCard';
import { useToast } from '@/components/Toast';

export default function ProductShow({ product, related }: { product: { id: number; name: string; slug: string; description: string | null; image_url: string | null; gallery_urls: string[]; effective_price: number; price: string; sale_price: string | null; size: string | null; color: string | null }; related: { id: number; name: string; slug: string; effective_price: number; image: string | null }[] }) {
    const [qty, setQty] = useState(1);
    const [adding, setAdding] = useState(false);
    const toast = useToast();
    const images = product.gallery_urls?.length ? product.gallery_urls : (product.image_url ? [product.image_url] : []);
    const mainImage = images[0] || 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600';

    return (
        <AppLayout>
            <Head title={`${product.name} - Rangla Charkha`} />
            <div className="max-w-6xl mx-auto px-6 py-16">
                <div className="grid md:grid-cols-2 gap-12">
                    <div className="aspect-[3/4] rounded-lg overflow-hidden bg-white/5 border-glow-gold animate-fade-in-up">
                        <img src={mainImage} alt={product.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="animate-fade-in-up animate-stagger-1">
                        <h1 className="font-['Cormorant_Garamond'] text-4xl font-light mb-4">{product.name}</h1>
                        <p className="text-[#DC5960] text-2xl font-semibold mb-6">
                            Rs {product.effective_price.toLocaleString()}
                            {product.sale_price && <span className="text-white/50 line-through text-lg ml-2">Rs {product.price}</span>}
                        </p>
                        {product.description && <p className="text-white/70 mb-6">{product.description}</p>}
                        <div className="flex items-center gap-4 mb-6">
                            <span>Quantity:</span>
                            <div className="flex border border-white/20 rounded">
                                <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-4 py-2">−</button>
                                <span className="px-4 py-2">{qty}</span>
                                <button onClick={() => setQty(qty + 1)} className="px-4 py-2">+</button>
                            </div>
                        </div>
                        <button
                            type="button"
                            disabled={adding}
                            onClick={() => {
                                setAdding(true);
                                router.post('/cart', { product_id: product.id, quantity: qty }, {
                                    preserveScroll: true,
                                    onSuccess: () => toast.show('Item added to cart!'),
                                    onFinish: () => setAdding(false),
                                });
                            }}
                            className="btn-glow bg-[#DC5960] text-black px-8 py-3 rounded-full font-semibold hover:bg-[#e87a80] transition disabled:opacity-50"
                        >
                            {adding ? 'Adding...' : 'Add to Cart'}
                        </button>
                    </div>
                </div>
                {related.length > 0 && (
                    <div className="mt-16 md:mt-20 animate-fade-in-up">
                        <h2 className="section-heading-glow font-serif text-2xl font-light text-[#f5f0eb] mb-6">Related Products</h2>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
                            {related.map((p) => (
                                <ProductCard key={p.id} product={p} />
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
