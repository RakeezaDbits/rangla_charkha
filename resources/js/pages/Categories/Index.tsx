import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/AppLayout';
import { usePremiumEffects } from '@/hooks/usePremiumEffects';

interface Category {
    id: number;
    name: string;
    slug: string;
    description: string | null;
    image: string | null;
    products_count: number;
}

export default function CategoriesIndex({ categories }: { categories: Category[] }) {
    usePremiumEffects([categories.length]);

    return (
        <AppLayout>
            <Head title="Categories - Rangla Charkha" />
            <section className="relative py-20 md:py-[100px] px-6 md:px-12 bg-[#0a0a0a] overflow-hidden">
                <div className="premium-glow premium-glow-gold absolute top-1/2 -right-20 w-[280px] h-[280px] -translate-y-1/2 opacity-[0.12]" aria-hidden />
                <div className="max-w-[1200px] mx-auto relative z-10">
                    <h1 className="section-title font-serif text-4xl font-light text-[#f5f0eb] mb-3 premium-section-reveal">Shop by Category</h1>
                    <p className="text-white/45 text-sm mb-14 premium-section-reveal">Browse our curated collections.</p>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {categories.map((cat, i) => (
                            <Link
                                key={cat.id}
                                href={`/products?category=${cat.slug}`}
                                className="premium-cat-card premium-section-reveal block"
                                style={{ transitionDelay: `${0.05 + i * 0.05}s` }}
                            >
                                <div className="premium-cat-card-inner">
                                    <div className="premium-cat-img">
                                        <img src={cat.image || 'https://images.unsplash.com/photo-1558171813-4c088753af8f?w=600'} alt={cat.name} />
                                    </div>
                                    <div className="p-3 pt-3 pb-1 relative z-[6]">
                                        <div className="premium-cat-name">{cat.name}</div>
                                        <div className="premium-cat-count">{cat.products_count} products</div>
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
