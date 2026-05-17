<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use App\Http\Resources\CategoryResource;

class TransactionResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id'             => $this->id,
            'type'           => $this->type,
            'amount'         => (float) $this->amount,
            'date'           => $this->date->format('Y-m-d'),
            'description'    => $this->description,
            'notes'          => $this->notes,
            'attachment_url' => $this->attachment_url,
            'category_id'    => $this->category_id,
            'category_name'  => $this->category?->name ?? 'Lainnya',
            'category'       => $this->category ? new CategoryResource($this->category) : null,
            'created_at'     => $this->created_at->format('Y-m-d H:i:s'),
        ];
    }
}