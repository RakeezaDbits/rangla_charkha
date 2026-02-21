import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';
import AppLayout from '../../layouts/AppLayout';
import Product3DGallery from '@/components/3D/Product3DGallery';
import { usePremiumEffects } from '@/hooks/usePremiumEffects';
import { useToast } from '@/components/Toast';

interface Product {
    id: number;
    name: string;
    slug: string;
    effective_price: number;
    image: string | null;
    price?: string;
    sale_price?: string | null;
}

export default function ProductsIndex({ products }: { products: { data: Product[] } }) {
    const [view3D, setView3D] = useState(false);
    usePremiumEffects([products.data.length]);
    const toast = useToast();

    if (view3D) {
        return (
            <AppLayout>
                <Head title="Products - Rangla Charkha" />
                <div className="fixed inset-0 z-40 pt-14 h-[calc(100vh-3.5rem)]">
                    <Product3DGallery products={products} onToggleView={() => setView3D(false)} className="h-full" />
                </div>
            </AppLayout>
        );
    }

    return (
        <AppLayout>
            <Head title="Products - Rangla Charkha" />
            <section className="relative py-16 md:py-20 px-6 md:px-12 bg-[#141414] overflow-hidden">
                <div className="premium-glow premium-glow-gold absolute top-1/2 -right-20 w-[280px] h-[280px] -translate-y-1/2 opacity-[0.1]" aria-hidden />
                <div className="max-w-[1200px] mx-auto relative z-10">
                    <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12 premium-section-reveal">
                        <div>
                            <h1 className="section-title font-serif text-4xl font-light text-[#f5f0eb] mb-1">Women&apos;s Collection</h1>
                            <p className="text-white/45 text-sm">Handpicked pieces for the modern woman.</p>
                        </div>
                        <button
                            type="button"
                            onClick={() => setView3D(true)}
                            className="btn-glow px-5 py-2.5 rounded-full bg-[#DC5960] text-[#0a0a0a] text-sm font-semibold hover:bg-[#e87a80] transition shrink-0"
                        >
                            3D View
                        </button>
                    </div>
                    <div className="premium-products-grid">
                        {products.data.map((product, i) => (
                            <Link
                                key={product.id}
                                href={`/products/${product.slug}`}
                                className="premium-product-card premium-section-reveal block"
                                style={{ transitionDelay: `${0.05 + i * 0.03}s` }}
                            >
                                <div className="premium-product-card-inner">
                                    <div className="premium-product-img">
                                        <img src={product.image || 'https://via.placeholder.com/500'} alt={product.name} />
                                        {product.sale_price && <span className="premium-product-badge">Sale</span>}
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
                </div>
            </section>
        </AppLayout>
    );
}
