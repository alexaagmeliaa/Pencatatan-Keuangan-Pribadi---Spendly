<?php

namespace App\Services;

use App\Models\Category;
use App\Models\Transaction;
use Illuminate\Pagination\LengthAwarePaginator;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;

class TransactionService
{
    public function getList(int $userId, array $filters): LengthAwarePaginator
    {
        $query = Transaction::with('category')
            ->forUser($userId)
            ->orderBy('date', 'desc')
            ->orderBy('created_at', 'desc');

        if (!empty($filters['type'])) {
            $query->ofType($filters['type']);
        }

        if (!empty($filters['category_id'])) {
            $query->where('category_id', $filters['category_id']);
        }

        if (!empty($filters['date_from']) || !empty($filters['date_to'])) {
            $query->dateRange($filters['date_from'] ?? null, $filters['date_to'] ?? null);
        }

        if (!empty($filters['month']) && !empty($filters['year'])) {
            $query->whereMonth('date', $filters['month'])
                ->whereYear('date', $filters['year']);
        }

        if (!empty($filters['search'])) {
            $keyword = $filters['search'];

            $query->where(function ($q) use ($keyword) {
                $q->where('description', 'ilike', "%{$keyword}%")
                    ->orWhere('notes', 'ilike', "%{$keyword}%")
                    ->orWhereHas('category', function ($cq) use ($keyword) {
                        $cq->where('name', 'ilike', "%{$keyword}%");
                    });
            });
        }

        return $query->paginate($filters['per_page'] ?? 10);
    }

    public function create(int $userId, array $data): Transaction
    {
        if (!empty($data['category'])) {
            $category = Category::firstOrCreate([
                'name' => $data['category'],
            ]);

            $data['category_id'] = $category->id;
            unset($data['category']);
        }

        if (!empty($data['attachment'])) {
            $data['attachment'] = $data['attachment']->store('attachments', 'public');
        }

        return Transaction::create(array_merge($data, [
            'user_id' => $userId,
        ]));
    }

    public function update(Transaction $transaction, array $data): Transaction
    {
        if (!empty($data['category'])) {
            $category = Category::firstOrCreate([
                'name' => $data['category'],
            ]);

            $data['category_id'] = $category->id;
            unset($data['category']);
        }

        if (!empty($data['attachment'])) {
            if ($transaction->attachment) {
                Storage::disk('public')->delete($transaction->attachment);
            }

            $data['attachment'] = $data['attachment']->store('attachments', 'public');
        }

        $transaction->update($data);

        return $transaction->fresh('category');
    }

    public function delete(Transaction $transaction): bool
    {
        return (bool) $transaction->delete();
    }

    public function getSummary(int $userId, ?int $month = null, ?int $year = null, ?string $dateFrom = null, ?string $dateTo = null): array
    {
        $query = Transaction::forUser($userId);

        if ($month && $year) {
            $query->whereMonth('date', $month)->whereYear('date', $year);
        }

        if ($dateFrom || $dateTo) {
            $query->dateRange($dateFrom, $dateTo);
        }

        $data = $query
            ->select(
                'type',
                DB::raw('SUM(amount) as total'),
                DB::raw('COUNT(*) as count')
            )
            ->groupBy('type')
            ->get()
            ->keyBy('type');

        $income = (float) ($data['pemasukan']->total ?? 0);
        $expense = (float) ($data['pengeluaran']->total ?? 0);

        return [
            'total_income' => $income,
            'total_expense' => $expense,
            'balance' => $income - $expense,
            'income_count' => (int) ($data['pemasukan']->count ?? 0),
            'expense_count' => (int) ($data['pengeluaran']->count ?? 0),
        ];
    }

    public function getCategoryBreakdown(int $userId, string $type, ?int $month, ?int $year): array
    {
        $query = Transaction::with('category')
            ->forUser($userId)
            ->ofType($type);

        if ($month && $year) {
            $query->whereMonth('date', $month)->whereYear('date', $year);
        }

        return $query
            ->select(
                'category_id',
                DB::raw('SUM(amount) as total'),
                DB::raw('COUNT(*) as count')
            )
            ->groupBy('category_id')
            ->with('category')
            ->get()
            ->map(fn ($item) => [
                'category' => $item->category?->name ?? 'Lainnya',
                'color' => $item->category?->color ?? '#888888',
                'total' => (float) $item->total,
                'count' => (int) $item->count,
                'percentage' => 0,
            ])
            ->pipe(function ($collection) {
                $grandTotal = $collection->sum('total');

                return $collection
                    ->map(function ($item) use ($grandTotal) {
                        $item['percentage'] = $grandTotal > 0
                            ? round(($item['total'] / $grandTotal) * 100, 2)
                            : 0;

                        return $item;
                    })
                    ->values()
                    ->toArray();
            });
    }
}