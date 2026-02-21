<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ProductController extends Controller
{
    public function index(Request $request): Response
    {
        $query = Product::where('is_active', true)->with('category');

        if ($request->filled('category')) {
            $query->whereHas('category', fn ($q) => $q->where('slug', $request->category));
        }

        if ($request->filled('search')) {
            $query->where('name', 'like', '%'.$request->search.'%');
        }

        $products = $query->latest()->paginate(12)->through(fn ($p) => [
            'id' => $p->id,
            'name' => $p->name,
            'slug' => $p->slug,
            'price' => $p->price,
            'sale_price' => $p->sale_price,
            'effective_price' => $p->getEffectivePrice(),
            'image' => $p->image_url,
            'category' => $p->category?->name,
        ]);

        $categories = Category::where('is_active', true)->orderBy('sort_order')->get(['id', 'name', 'slug']);

        return Inertia::render('Products/Index', [
            'products' => $products,
            'categories' => $categories,
        ]);
    }

    public function show(Product $product): Response
    {
        $product->load('category');
        $gallery = collect($product->getGalleryUrls())
            ->map(fn ($p) => $p && str_starts_with((string) $p, 'http') ? $p : ($p ? asset('storage/'.$p) : null))
            ->filter()
            ->values()
            ->toArray();
        $product->gallery_urls = ! empty($gallery) ? $gallery : ($product->image_url ? [$product->image_url] : []);
        $product->effective_price = $product->getEffectivePrice();

        $related = Product::where('is_active', true)
            ->where('id', '!=', $product->id)
            ->where('category_id', $product->category_id)
            ->limit(4)
            ->get()
            ->map(fn ($p) => [
                'id' => $p->id,
                'name' => $p->name,
                'slug' => $p->slug,
                'effective_price' => $p->getEffectivePrice(),
                'image' => $p->image_url,
            ]);

        return Inertia::render('Products/Show', [
            'product' => $product,
            'related' => $related,
        ]);
    }
}
