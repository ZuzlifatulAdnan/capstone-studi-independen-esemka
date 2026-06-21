<?php

namespace Database\Factories;

use App\Models\Artikel;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Artikel>
 */
class ArtikelFactory extends Factory
{
    protected $model = Artikel::class;

    public function definition(): array
    {
        return [
            'title' => fake()->sentence(5),
            'deskripsi' => fake()->paragraph(),
            'image' => 'https://picsum.photos/seed/'.fake()->unique()->numberBetween(10000, 19999).'/600/400',
            'date' => fake()->date(),
            'link' => fake()->url(),
        ];
    }
}
