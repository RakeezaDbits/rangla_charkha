<?php

namespace App\Http\Controllers;

use App\Models\Category;
use Inertia\Inertia;
use Inertia\Response;

class CategoryController extends Controller
{
    public function index(): Response
    {
        $categories = Category::where('is_active', true)
            ->orderBy('sort_order')
            ->get(['id', 'name', 'slug', 'description', 'image'])
            ->map(fn ($c) => [
                'id' => $c->id,
                'name' => $c->name,
                'slug' => $c->slug,
                'description' => $c->description,
                'image' => $c->image ? (str_starts_with($c->image, 'http') ? $c->image : asset('storage/'.$c->image)) : null,
                'products_count' => $c->products()->where('is_active', true)->count(),
            ]);

        return Inertia::render('Categories/Index', [
            'categories' => $categories,
        ]);
    }
}
