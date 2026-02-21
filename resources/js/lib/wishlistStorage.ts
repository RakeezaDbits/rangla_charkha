const WISHLIST_KEY = 'rangla_wishlist';

export interface WishlistItem {
    id: number;
    name: string;
    slug: string;
    effective_price: number;
    image: string | null;
}

export function getGuestWishlist(): WishlistItem[] {
    try {
        const raw = localStorage.getItem(WISHLIST_KEY);
        return raw ? JSON.parse(raw) : [];
    } catch {
        return [];
    }
}

export function addToGuestWishlist(item: WishlistItem): void {
    const list = getGuestWishlist();
    if (list.some((i) => i.id === item.id)) return;
    list.push(item);
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(list));
    window.dispatchEvent(new CustomEvent('wishlist-updated'));
}

export function removeFromGuestWishlist(productId: number): void {
    const list = getGuestWishlist().filter((i) => i.id !== productId);
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(list));
    window.dispatchEvent(new CustomEvent('wishlist-updated'));
}

export function isInGuestWishlist(productId: number): boolean {
    return getGuestWishlist().some((i) => i.id === productId);
}
