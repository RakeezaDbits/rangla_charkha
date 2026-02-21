<?php

namespace App\Http\Controllers;

use App\Models\Order;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class OrderController extends Controller
{
    public function track(Request $request, string $orderNumber): Response
    {
        $order = Order::where('order_number', $orderNumber)->with('items.product')->firstOrFail();

        if (auth()->check() && $order->user_id !== auth()->id()) {
            abort(403);
        }

        if (! auth()->check() && $request->filled('email') && $order->email !== $request->email) {
            abort(403);
        }

        $orderData = [
            'order_number' => $order->order_number,
            'status' => $order->status,
            'total' => $order->total,
            'tracking_number' => $order->tracking_number,
            'tracking_events' => $order->tracking_events,
            'created_at' => $order->created_at,
            'items' => $order->items->map(fn ($i) => [
                'product_name' => $i->product_name,
                'quantity' => $i->quantity,
                'price' => $i->price,
                'product_image_url' => $i->product_image ? asset('storage/'.$i->product_image) : null,
            ]),
        ];

        return Inertia::render('Orders/Track', [
            'order' => $orderData,
        ]);
    }
}
