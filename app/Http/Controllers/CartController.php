<?php

namespace App\Http\Controllers;

use App\Models\Product;
use App\Services\Cart;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class CartController extends Controller
{
    public function __construct(
        protected Cart $cart
    ) {}

    public function index(): Response
    {
        $items = $this->cart->items()->map(fn ($item) => [
            'id' => $item->id,
            'product' => [
                'id' => $item->product->id,
                'name' => $item->product->name,
                'slug' => $item->product->slug,
                'image' => $item->product->image_url,
                'effective_price' => $item->product->getEffectivePrice(),
            ],
            'quantity' => $item->quantity,
            'size' => $item->size,
            'color' => $item->color,
            'subtotal' => $item->subtotal,
        ]);

        return Inertia::render('Cart/Index', [
            'items' => $items,
            'total' => $this->cart->total(),
            'count' => $this->cart->count(),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $request->validate([
            'product_id' => 'required|exists:products,id',
            'quantity' => 'integer|min:1|max:10',
            'size' => 'nullable|string|max:50',
            'color' => 'nullable|string|max:50',
        ]);

        $product = Product::findOrFail($request->product_id);
        $this->cart->add($product, $request->integer('quantity', 1), $request->size, $request->color);

        return back()->with('success', 'Added to cart');
    }

    public function update(Request $request): RedirectResponse
    {
        $request->validate([
            'id' => 'required|string',
            'quantity' => 'required|integer|min:0',
        ]);

        $this->cart->update($request->id, $request->quantity);

        return back();
    }

    public function destroy(string $id): RedirectResponse
    {
        $this->cart->remove($id);

        return back();
    }
}
