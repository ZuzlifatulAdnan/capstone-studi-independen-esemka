<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

/**
 * @property int $id
 * @property string $title
 * @property string $deskripsi
 * @property string $image
 * @property string|null $date
 * @property string|null $link
 */
class Artikel extends Model
{
    /** @use HasFactory<\Database\Factories\ArtikelFactory> */
    use HasFactory;

    protected $table = 'artikel';

    protected $fillable = [
        'title',
        'deskripsi',
        'image',
        'date',
        'link',
    ];

    protected function casts(): array
    {
        return [
            'date' => 'date:Y-m-d',
        ];
    }
}
