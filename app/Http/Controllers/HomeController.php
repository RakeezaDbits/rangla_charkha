<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\HeroSlide;
use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    public function __invoke(Request $request): Response
    {
        $slides = HeroSlide::with('product')
            ->where('is_active', true)
            ->orderBy('sort_order')
            ->get()
            ->map(fn ($s) => [
                'id' => $s->id,
                'title' => $s->title,
                'subtitle' => $s->subtitle,
                'description' => $s->description,
                'image' => $s->image ? asset('storage/'.$s->image) : null,
                'button_text' => $s->button_text,
                'button_link' => $s->button_link,
                'price' => $s->price,
                'tag' => $s->tag,
                'product_slug' => $s->product?->slug,
            ]);

        $categories = Category::where('is_active', true)
            ->orderBy('sort_order')
            ->limit(4)
            ->get(['id', 'name', 'slug', 'description', 'image'])
            ->map(fn ($c) => [
                'id' => $c->id,
                'name' => $c->name,
                'slug' => $c->slug,
                'description' => $c->description,
                'image' => $c->image ? (str_starts_with($c->image, 'http') ? $c->image : asset('storage/'.$c->image)) : null,
                'products_count' => $c->products()->where('is_active', true)->count(),
            ]);

        $featuredProducts = Product::where('is_active', true)
            ->where('is_featured', true)
            ->limit(5)
            ->get()
            ->map(fn ($p) => [
                'id' => $p->id,
                'name' => $p->name,
                'slug' => $p->slug,
                'price' => $p->price,
                'sale_price' => $p->sale_price,
                'effective_price' => $p->getEffectivePrice(),
                'image' => $p->image_url,
            ]);

        return Inertia::render('Home', [
            'slides' => $slides,
            'categories' => $categories,
            'featuredProducts' => $featuredProducts,
        ]);
    }
}
