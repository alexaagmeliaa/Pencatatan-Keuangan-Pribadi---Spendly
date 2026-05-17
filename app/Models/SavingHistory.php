<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class SavingHistory extends Model
{
    protected $fillable = [
        'saving_target_id',
        'amount',
        'date',
    ];

    protected $casts = [
        'amount' => 'decimal:2',
        'date'   => 'date',
    ];

    public function savingTarget(): BelongsTo
    {
        return $this->belongsTo(SavingTarget::class);
    }
}
