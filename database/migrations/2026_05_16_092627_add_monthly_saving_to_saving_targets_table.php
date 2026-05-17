<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('saving_targets', function (Blueprint $table) {
            $table->decimal('monthly_saving', 15, 2)
                  ->default(0)
                  ->after('saved_amount');
        });
    }

    public function down(): void
    {
        Schema::table('saving_targets', function (Blueprint $table) {
            $table->dropColumn('monthly_saving');
        });
    }
};