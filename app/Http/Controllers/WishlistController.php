<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class WishlistController extends Controller
{
    public function index(): Response
    {
        $items = auth()->check()
            ? auth()->user()->wishlistItems()
                ->with('product')
                ->get()
                ->map(fn ($item) => [
                    'id' => $item->id,
                    'product' => [
                        'id' => $item->product->id,
                        'name' => $item->product->name,
                        'slug' => $item->product->slug,
                        'effective_price' => $item->product->getEffectivePrice(),
                        'image' => $item->product->image_url,
                    ],
                ])
            : collect();

        return Inertia::render('Wishlist/Index', [
            'items' => $items,
        ]);
    }

    public function store(Product $product): RedirectResponse
    {
        auth()->user()->wishlistItems()->firstOrCreate(['product_id' => $product->id]);

        return back();
    }

    public function destroy(Product $product): RedirectResponse
    {
        auth()->user()->wishlistItems()->where('product_id', $product->id)->delete();

        return back();
    }
}
