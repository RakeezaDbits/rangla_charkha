import { Link, router, usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import { useToast } from '@/components/Toast';
import { addToGuestWishlist, isInGuestWishlist, removeFromGuestWishlist } from '@/lib/wishlistStorage';

interface ProductCardProps {
    product: {
        id: number;
        name: string;
        slug: string;
        effective_price: number;
        image: string | null;
        price?: string | number;
        sale_price?: string | null;
    };
    initialWishlisted?: boolean;
}

export default function ProductCard({ product, initialWishlisted }: ProductCardProps) {
    const { auth } = usePage().props as { auth?: { user?: unknown } };
    const isLoggedIn = !!auth?.user;
    const [isWishlisted, setIsWishlisted] = useState(
        initialWishlisted ?? (isLoggedIn ? false : isInGuestWishlist(product.id))
    );
    const [isAddingToCart, setIsAddingToCart] = useState(false);
    const toast = useToast();

    useEffect(() => {
        if (!isLoggedIn) setIsWishlisted(isInGuestWishlist(product.id));
    }, [isLoggedIn, product.id]);
    const imgSrc = product.image || 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600';
    const hasSale = !!product.sale_price;
    const discountPercentage = hasSale && product.price 
        ? Math.round(((Number(product.price) - product.effective_price) / Number(product.price)) * 100)
        : 0;

    const handleAddToCart = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (isAddingToCart) return;
        setIsAddingToCart(true);
        router.post('/cart', { product_id: product.id, quantity: 1 }, {
            preserveScroll: true,
            onSuccess: () => {
                toast.show('Item added to cart!');
            },
            onFinish: () => setTimeout(() => setIsAddingToCart(false), 800),
        });
    };

    const handleWishlist = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (isLoggedIn) {
            setIsWishlisted(!isWishlisted);
            if (isWishlisted) {
                router.delete(`/wishlist/${product.id}`, { preserveScroll: true });
            } else {
                router.post(`/wishlist/${product.id}`, {}, { preserveScroll: true });
            }
        } else {
            if (isWishlisted) {
                removeFromGuestWishlist(product.id);
            } else {
                addToGuestWishlist({
                    id: product.id,
                    name: product.name,
                    slug: product.slug,
                    effective_price: product.effective_price,
                    image: product.image,
                });
            }
            setIsWishlisted(!isWishlisted);
        }
    };

    return (
        <Link href={`/products/${product.slug}`} className="group block h-full">
            <article className="relative bg-gradient-to-b from-[#1a1a1a] to-[#141414] rounded-2xl border border-white/[0.06] overflow-hidden hover:border-[rgba(200,169,126,0.2)] card-glow-hover h-full flex flex-col">
                {/* Image Container */}
                <div className="relative aspect-[3/4] overflow-hidden bg-gradient-to-br from-[#222] to-[#1a1a1a]">
                    {/* Main Image */}
                    <img
                        src={imgSrc}
                        alt={product.name}
                        className="w-full h-full object-cover object-center transition-all duration-700 ease-out group-hover:scale-110 group-hover:rotate-0.5"
                        loading="lazy"
                    />

                    {/* Overlay Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    {/* Sale Badge */}
                    {hasSale && (
                        <div className="absolute top-4 left-4 flex items-center gap-2">
                            <span className="px-3 py-1.5 rounded-full bg-gradient-to-r from-[#c8a97e] to-[#dbb68c] text-[#0a0a0a] text-[11px] font-bold uppercase tracking-wider shadow-lg animate-pulse">
                                Sale
                            </span>
                            {discountPercentage > 0 && (
                                <span className="px-3 py-1.5 rounded-full bg-red-500/90 backdrop-blur text-white text-[11px] font-bold shadow-lg">
                                    -{discountPercentage}%
                                </span>
                            )}
                        </div>
                    )}

                    {/* Wishlist Button */}
                    <button
                        type="button"
                        onClick={handleWishlist}
                        className={`absolute top-4 right-4 w-10 h-10 rounded-full backdrop-blur flex items-center justify-center transition-all duration-300 z-10 ${
                            isWishlisted 
                                ? 'bg-[#ff6b8a] text-white scale-110' 
                                : 'bg-black/40 text-white hover:bg-[#ff6b8a]/40 hover:text-[#ff6b8a] hover:scale-110'
                        } md:opacity-0 md:group-hover:opacity-100`}
                        title={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
                        aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
                    >
                        <svg 
                            className={`w-4 h-4 transition-transform duration-300 ${isWishlisted ? 'scale-110' : ''}`} 
                            fill={isWishlisted ? "currentColor" : "none"} 
                            stroke="currentColor" 
                            strokeWidth={2} 
                            viewBox="0 0 24 24"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                    </button>

                    {/* Quick Actions Overlay */}
                    <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out">
                        <div className="bg-gradient-to-t from-black/90 via-black/70 to-transparent pt-12 pb-4 px-4">
                            <div className="flex items-center gap-2">
                                <button
                                    type="button"
                                    onClick={handleAddToCart}
                                    disabled={isAddingToCart}
                                    className={`flex-1 py-3 px-4 rounded-xl font-semibold text-sm transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] ${
                                        isAddingToCart
                                            ? 'bg-green-500 text-white'
                                            : 'btn-glow bg-gradient-to-r from-[#c8a97e] to-[#dbb68c] text-[#0a0a0a] hover:from-[#d4b88a] hover:to-[#e6c59c]'
                                    } shadow-lg shadow-black/25`}
                                >
                                    {isAddingToCart ? (
                                        <span className="flex items-center justify-center gap-2">
                                            <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                            </svg>
                                            <span>Adding...</span>
                                        </span>
                                    ) : (
                                        'Add to Cart'
                                    )}
                                </button>
                                <button
                                    type="button"
                                    className="p-3 rounded-xl bg-white/10 backdrop-blur hover:bg-white/20 transition-colors"
                                    title="Quick view"
                                >
                                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Product Info */}
                <div className="p-4 flex-1 flex flex-col">
                    <h3 className="font-medium text-[15px] text-white/90 group-hover:text-[#c8a97e] transition-colors duration-300 line-clamp-2 leading-snug mb-2 min-h-[2.5rem]">
                        {product.name}
                    </h3>
                    
                    {/* Price Section */}
                    <div className="flex items-baseline gap-2 mt-auto">
                        <span className="text-[#c8a97e] font-bold text-lg">
                            Rs {product.effective_price.toLocaleString()}
                        </span>
                        {hasSale && product.price && (
                            <span className="text-white/40 line-through text-sm">
                                Rs {Number(product.price).toLocaleString()}
                            </span>
                        )}
                    </div>

                    {/* Rating Placeholder (Optional) */}
                    <div className="flex items-center gap-1 mt-2">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <svg key={star} className="w-3 h-3 text-[#c8a97e] fill-current" viewBox="0 0 20 20">
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                        ))}
                        <span className="text-white/40 text-xs ml-1">(24)</span>
                    </div>
                </div>
            </article>
        </Link>
    );
}