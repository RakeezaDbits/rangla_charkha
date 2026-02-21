<?php

namespace App\Services;

use App\Models\Product;
use Illuminate\Support\Collection;

class Cart
{
    protected string $key = 'cart';

    public function add(Product $product, int $quantity = 1, ?string $size = null, ?string $color = null): void
    {
        $cart = $this->all();
        $id = $this->generateId($product->id, $size, $color);
        $existing = $cart->get($id);

        if ($existing) {
            $cart->put($id, [
                'product_id' => $product->id,
                'quantity' => $existing['quantity'] + $quantity,
                'size' => $size,
                'color' => $color,
            ]);
        } else {
            $cart->put($id, [
                'product_id' => $product->id,
                'quantity' => $quantity,
                'size' => $size,
                'color' => $color,
            ]);
        }

        session()->put($this->key, $cart->toArray());
    }

    public function update(string $id, int $quantity): void
    {
        $cart = $this->all();
        if ($cart->has($id)) {
            if ($quantity <= 0) {
                $cart->forget($id);
            } else {
                $item = $cart->get($id);
                $item['quantity'] = $quantity;
                $cart->put($id, $item);
            }
            session()->put($this->key, $cart->toArray());
        }
    }

    public function remove(string $id): void
    {
        $cart = $this->all();
        $cart->forget($id);
        session()->put($this->key, $cart->toArray());
    }

    public function clear(): void
    {
        session()->forget($this->key);
    }

    public function all(): Collection
    {
        return collect(session($this->key, []));
    }

    public function count(): int
    {
        return $this->all()->sum('quantity');
    }

    public function total(): float
    {
        $total = 0;
        foreach ($this->all() as $id => $item) {
            $product = Product::find($item['product_id']);
            if ($product) {
                $total += $product->getEffectivePrice() * $item['quantity'];
            }
        }

        return round($total, 2);
    }

    public function items(): Collection
    {
        $items = collect();
        foreach ($this->all() as $id => $item) {
            $product = Product::find($item['product_id']);
            if ($product) {
                $items->push((object) [
                    'id' => $id,
                    'product' => $product,
                    'quantity' => $item['quantity'],
                    'size' => $item['size'] ?? null,
                    'color' => $item['color'] ?? null,
                    'subtotal' => $product->getEffectivePrice() * $item['quantity'],
                ]);
            }
        }

        return $items;
    }

    protected function generateId(int $productId, ?string $size, ?string $color): string
    {
        return $productId.'_'.($size ?? 'x').'_'.($color ?? 'x');
    }
}
