<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Services\Cart;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use Stripe\StripeClient;

class CheckoutController extends Controller
{
    public function __construct(
        protected Cart $cart
    ) {}

    public function createPaymentIntent(Request $request): JsonResponse
    {
        $request->validate([
            'amount' => 'required|numeric|min:1',
        ]);

        // Stripe uses USD - convert PKR to USD (configurable rate)
        $pkrToUsd = (float) (config('services.stripe.pkr_to_usd', 278));
        $amountUsdCents = (int) round(($request->amount / $pkrToUsd) * 100);

        $stripe = new StripeClient(config('services.stripe.secret'));
        $intent = $stripe->paymentIntents->create([
            'amount' => max(50, $amountUsdCents),
            'currency' => 'usd',
            'automatic_payment_methods' => ['enabled' => true],
        ]);

        return response()->json(['clientSecret' => $intent->client_secret]);
    }

    public function index(): Response
    {
        $items = $this->cart->items()->map(fn ($item) => [
            'id' => $item->id,
            'product' => [
                'id' => $item->product->id,
                'name' => $item->product->name,
                'slug' => $item->product->slug,
                'image' => $item->product->image ? asset('storage/'.$item->product->image) : null,
                'effective_price' => $item->product->getEffectivePrice(),
            ],
            'quantity' => $item->quantity,
            'size' => $item->size,
            'color' => $item->color,
            'subtotal' => $item->subtotal,
        ]);

        return Inertia::render('Checkout/Index', [
            'items' => $items,
            'total' => $this->cart->total(),
            'stripeKey' => config('services.stripe.key'),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email',
            'phone' => 'required|string|max:20',
            'address' => 'required|string',
            'city' => 'nullable|string|max:100',
            'payment_method' => 'required|in:stripe',
            'payment_intent_id' => 'required|string',
        ]);

        $items = $this->cart->items();
        if ($items->isEmpty()) {
            return back()->withErrors(['cart' => 'Your cart is empty']);
        }

        $subtotal = $this->cart->total();
        $shipping = 200;
        $total = $subtotal + $shipping;

        if ($request->payment_method === 'stripe') {
            $stripe = new StripeClient(config('services.stripe.secret'));
            $intent = $stripe->paymentIntents->retrieve($request->payment_intent_id);
            if ($intent->status !== 'succeeded') {
                return back()->withErrors(['payment' => 'Payment was not completed. Please try again.']);
            }
        }

        $order = Order::create([
            'order_number' => Order::generateOrderNumber(),
            'user_id' => auth()->id(),
            'email' => $request->email,
            'name' => $request->name,
            'phone' => $request->phone,
            'address' => $request->address,
            'city' => $request->city,
            'subtotal' => $subtotal,
            'shipping' => $shipping,
            'total' => $total,
            'payment_method' => $request->payment_method,
            'payment_status' => 'paid',
            'status' => 'pending',
            'stripe_payment_intent_id' => $request->payment_intent_id,
        ]);

        foreach ($items as $item) {
            $order->items()->create([
                'product_id' => $item->product->id,
                'product_name' => $item->product->name,
                'product_image' => $item->product->image,
                'quantity' => $item->quantity,
                'price' => $item->product->getEffectivePrice(),
                'size' => $item->size,
                'color' => $item->color,
            ]);
        }

        $this->cart->clear();

        return redirect()->route('orders.track', $order->order_number)
            ->with('success', 'Order placed successfully');
    }
}
