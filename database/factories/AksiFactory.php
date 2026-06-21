<?php

namespace Database\Factories;

use App\Models\Aksi;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Aksi>
 */
class AksiFactory extends Factory
{
    protected $model = Aksi::class;

    public function definition(): array
    {
        return [
            'title' => fake()->sentence(4),
            'deskripsi' => fake()->paragraph(),
            'image' => 'https://picsum.photos/seed/'.fake()->unique()->numberBetween(1, 9999).'/600/400',
            'date' => fake()->date(),
            'link' => fake()->url(),
        ];
    }
}
