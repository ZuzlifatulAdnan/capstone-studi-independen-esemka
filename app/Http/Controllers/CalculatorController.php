<?php

namespace App\Http\Controllers;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class CalculatorController extends Controller
{
    /**
     * Emission factors (kg CO2-eq per unit) — same values as the original app.
     */
    private const CO2_PER_KWH = 0.546;          // per kWh of electricity

    private const CO2_PER_LITER_GASOLINE = 2.392; // per liter of petrol (bensin)

    private const CO2_PER_LITER_DIESEL = 2.663;   // per liter of diesel (solar)

    public function index(): Response
    {
        return Inertia::render('Calculator', [
            'factors' => [
                'electricity' => self::CO2_PER_KWH,
                'gasoline' => self::CO2_PER_LITER_GASOLINE,
                'diesel' => self::CO2_PER_LITER_DIESEL,
            ],
        ]);
    }

    /**
     * Optional server-side computation endpoint (the Vue page can also compute
     * the result client-side using the shared factors).
     */
    public function calculate(Request $request): JsonResponse
    {
        $data = $request->validate([
            'electricity' => ['nullable', 'numeric', 'min:0'],
            'gasoline' => ['nullable', 'numeric', 'min:0'],
            'diesel' => ['nullable', 'numeric', 'min:0'],
        ]);

        $total = ((float) ($data['electricity'] ?? 0)) * self::CO2_PER_KWH
            + ((float) ($data['gasoline'] ?? 0)) * self::CO2_PER_LITER_GASOLINE
            + ((float) ($data['diesel'] ?? 0)) * self::CO2_PER_LITER_DIESEL;

        return response()->json([
            'total' => round($total, 2),
            'unit' => 'kg CO2-eq',
        ]);
    }
}
