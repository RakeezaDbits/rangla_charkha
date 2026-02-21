<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Product;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class ProductSeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            ['name' => 'Dupattas', 'slug' => 'dupattas', 'description' => 'Elegant dupattas for every occasion', 'sort_order' => 1, 'image' => 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?w=600'],
            ['name' => 'Kurtas', 'slug' => 'kurtas', 'description' => 'Comfortable and stylish kurtas', 'sort_order' => 2, 'image' => 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600'],
            ['name' => 'Shalwar Kameez', 'slug' => 'shalwar-kameez', 'description' => 'Traditional and modern sets', 'sort_order' => 3, 'image' => 'https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=600'],
            ['name' => 'Accessories', 'slug' => 'accessories', 'description' => 'Bags, jewellery and more', 'sort_order' => 4, 'image' => 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600'],
        ];

        foreach ($categories as $cat) {
            Category::updateOrCreate(
                ['slug' => $cat['slug']],
                array_merge($cat, ['is_active' => true])
            );
        }

        $products = [
            ['name' => 'Emerald Silk Dupatta', 'price' => 2499, 'sale_price' => 1999, 'category' => 'dupattas', 'img' => 'https://images.unsplash.com/photo-1558171813-4c088753af8f?w=600'],
            ['name' => 'Ivory Pashmina Stole', 'price' => 1899, 'category' => 'dupattas', 'img' => 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?w=600'],
            ['name' => 'Rose Gold Anarkali Kurti', 'price' => 3499, 'sale_price' => 2999, 'category' => 'kurtas', 'img' => 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600'],
            ['name' => 'Midnight Blue Shalwar Kameez', 'price' => 4599, 'category' => 'shalwar-kameez', 'img' => 'https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=600'],
            ['name' => 'Saffron Chiffon Dupatta', 'price' => 2799, 'sale_price' => 2299, 'category' => 'dupattas', 'img' => 'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=600'],
            ['name' => 'Jade Green Straight Kurti', 'price' => 3999, 'category' => 'kurtas', 'img' => 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600'],
            ['name' => 'Burgundy Embroidered Suit', 'price' => 1999, 'sale_price' => 1499, 'category' => 'shalwar-kameez', 'img' => 'https://images.unsplash.com/photo-1583496661160-fb5886a0509b?w=600'],
            ['name' => 'Gold Clasp Clutch Bag', 'price' => 1299, 'category' => 'accessories', 'img' => 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600'],
            ['name' => 'Pearl White Formal Suit', 'price' => 5299, 'category' => 'shalwar-kameez', 'img' => 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600'],
            ['name' => 'Teal Silk Evening Kurti', 'price' => 4299, 'sale_price' => 3699, 'category' => 'kurtas', 'img' => 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600'],
            ['name' => 'Coral Organza Stole', 'price' => 899, 'category' => 'dupattas', 'img' => 'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=600'],
            ['name' => 'Silver Drop Earrings', 'price' => 599, 'category' => 'accessories', 'img' => 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600'],
        ];

        $categoryIds = Category::pluck('id', 'slug')->toArray();

        foreach ($products as $p) {
            $slug = Str::slug($p['name']);
            Product::firstOrCreate(
                ['slug' => $slug],
                [
                    'category_id' => $categoryIds[$p['category']] ?? null,
                    'name' => $p['name'],
                    'description' => 'Handcrafted with love. Perfect for the woman who knows style.',
                    'image' => $p['img'],
                    'price' => $p['price'],
                    'sale_price' => $p['sale_price'] ?? null,
                    'stock' => rand(5, 50),
                    'sku' => 'RC-'.strtoupper(Str::random(6)),
                    'is_active' => true,
                    'is_featured' => rand(0, 1) === 1,
                ]
            );
        }

        Product::whereIn('name', array_column($products, 'name'))->update(['is_featured' => true]);
    }
}
