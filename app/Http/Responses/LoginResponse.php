<?php

namespace App\Http\Responses;

use Illuminate\Http\RedirectResponse;
use Laravel\Fortify\Contracts\LoginResponse as LoginResponseContract;

class LoginResponse implements LoginResponseContract
{
    /**
     * Send admins to the admin panel, everyone else to the home page.
     */
    public function toResponse($request): RedirectResponse
    {
        $user = $request->user();

        if ($user && $user->hasRole('admin')) {
            return redirect()->intended('/admin');
        }

        return redirect()->intended('/');
    }
}
