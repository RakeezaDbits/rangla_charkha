<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Product extends Model
{
    protected $fillable = [
        'category_id',
        'name',
        'slug',
        'description',
        'image',
        'gallery',
        'price',
        'sale_price',
        'stock',
        'sku',
        'is_active',
        'is_featured',
        'size',
        'color',
    ];

    protected $appends = ['image_url'];

    protected function casts(): array
    {
        return [
            'gallery' => 'array',
            'price' => 'decimal:2',
            'sale_price' => 'decimal:2',
            'is_active' => 'boolean',
            'is_featured' => 'boolean',
        ];
    }

    public function category(): BelongsTo
    {
        return $this->belongsTo(Category::class);
    }

    public function wishlistItems(): HasMany
    {
        return $this->hasMany(WishlistItem::class);
    }

    public function getEffectivePrice(): float
    {
        return (float) ($this->sale_price ?? $this->price);
    }

    public function getImageUrlAttribute(): ?string
    {
        if (! $this->image) {
            return null;
        }

        return str_starts_with($this->image, 'http') ? $this->image : asset('storage/'.$this->image);
    }

    public function getGalleryUrls(): array
    {
        $urls = [];
        if ($this->image) {
            $urls[] = $this->image;
        }
        if (is_array($this->gallery)) {
            $urls = array_merge($urls, $this->gallery);
        }

        return $urls;
    }
}
