<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Order extends Model
{
    protected $fillable = [
        'order_number',
        'user_id',
        'email',
        'name',
        'phone',
        'address',
        'city',
        'state',
        'postal_code',
        'country',
        'subtotal',
        'shipping',
        'total',
        'payment_method',
        'payment_status',
        'status',
        'tracking_number',
        'tracking_events',
        'stripe_payment_intent_id',
    ];

    protected function casts(): array
    {
        return [
            'subtotal' => 'decimal:2',
            'shipping' => 'decimal:2',
            'total' => 'decimal:2',
            'tracking_events' => 'array',
        ];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function items(): HasMany
    {
        return $this->hasMany(OrderItem::class);
    }

    public static function generateOrderNumber(): string
    {
        $prefix = 'RC';
        $date = now()->format('ymd');
        $random = strtoupper(substr(uniqid(), -4));
        $sequence = str_pad((string) (self::whereDate('created_at', today())->count() + 1), 3, '0', STR_PAD_LEFT);

        return $prefix.$date.$random.$sequence;
    }
}
