<?php

namespace App\Http\Controllers;

use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class TrackOrderController extends Controller
{
    public function show(): Response
    {
        return Inertia::render('Track/Index');
    }

    public function store(Request $request): RedirectResponse
    {
        $request->validate([
            'order_number' => 'required|string|max:64',
        ]);

        return redirect()->route('orders.track', $request->order_number);
    }
}
