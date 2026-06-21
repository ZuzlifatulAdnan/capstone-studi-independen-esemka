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
class Aksi extends Model
{
    /** @use HasFactory<\Database\Factories\AksiFactory> */
    use HasFactory;

    protected $table = 'aksi';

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
