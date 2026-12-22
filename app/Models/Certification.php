<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Certification extends Model
{
    use HasFactory;

    public const TYPE_CERTIFICATION = 'certification';

    public const TYPE_ACHIEVEMENT = 'achievement';

    public const TYPES = [
        self::TYPE_CERTIFICATION,
        self::TYPE_ACHIEVEMENT,
    ];

    protected $fillable = [
        'title',
        'type',
        'category',
        'issuer',
        'issued_at',
        'credential_id',
        'credential_url',
        'description',
        'certificate_file',
        'published',
        'sort_order',
    ];

    protected function casts(): array
    {
        return [
            'published' => 'boolean',
            'sort_order' => 'integer',
        ];
    }

    public function scopePublished(Builder $query): Builder
    {
        return $query->where('published', true);
    }

    public function scopeOrdered(Builder $query): Builder
    {
        return $query->orderBy('sort_order')->orderByDesc('created_at');
    }
}
