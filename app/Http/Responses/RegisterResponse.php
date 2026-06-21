<?php

namespace App\Http\Responses;

use Illuminate\Http\RedirectResponse;
use Laravel\Fortify\Contracts\RegisterResponse as RegisterResponseContract;

class RegisterResponse implements RegisterResponseContract
{
    /**
     * After registering, new users land on the home page.
     */
    public function toResponse($request): RedirectResponse
    {
        return redirect()->intended('/');
    }
}
