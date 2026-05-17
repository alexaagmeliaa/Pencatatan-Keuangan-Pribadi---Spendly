<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class TransactionRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'type'        => 'required|in:pemasukan,pengeluaran',
            'amount'      => 'required|numeric|min:1|max:999999999999',
            'date'        => 'required|date_format:Y-m-d',
            'category'    => 'required|string|max:100',
            'category_id' => 'nullable|exists:categories,id',
            'description' => 'nullable|string|max:255',
            'notes'       => 'nullable|string|max:2000',
            'attachment'  => 'nullable|file|mimes:jpg,jpeg,png,pdf|max:2048',
        ];
    }

    public function messages(): array
    {
        return [
            'type.required'        => 'Tipe transaksi wajib diisi.',
            'type.in'              => 'Tipe transaksi harus pemasukan atau pengeluaran.',
            'amount.required'      => 'Jumlah wajib diisi.',
            'amount.numeric'       => 'Jumlah harus berupa angka.',
            'amount.min'           => 'Jumlah minimal Rp 1.',
            'amount.max'           => 'Jumlah melebihi batas maksimal.',
            'date.required'        => 'Tanggal wajib diisi.',
            'date.date_format'     => 'Format tanggal harus YYYY-MM-DD.',
            'category.required'    => 'Kategori wajib dipilih.',
            'category.string'      => 'Kategori harus berupa teks.',
            'category.max'         => 'Kategori maksimal 100 karakter.',
            'category_id.exists'   => 'Kategori tidak valid.',
            'description.max'      => 'Deskripsi maksimal 255 karakter.',
            'notes.max'            => 'Catatan maksimal 2000 karakter.',
            'attachment.mimes'     => 'File hanya boleh JPG, PNG, atau PDF.',
            'attachment.max'       => 'Ukuran file maksimal 2MB.',
        ];
    }
}