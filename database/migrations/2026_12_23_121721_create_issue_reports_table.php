<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('issue_reports', function (Blueprint $table) {
            $table->id();
            $table->string('reference_number', 32)->unique();
            $table->string('name', 120)->nullable();
            $table->string('phone', 40)->nullable();
            $table->string('ward', 60)->index();
            $table->string('exact_area', 180);
            $table->string('issue_type', 40)->index();
            $table->text('description');
            $table->string('photo_path')->nullable();
            $table->string('photo_original_name')->nullable();
            $table->boolean('consent_given')->default(false);
            $table->timestamp('consent_at')->nullable();
            $table->string('status', 30)->default('new')->index();
            $table->text('team_notes')->nullable();
            $table->timestamp('resolved_at')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('issue_reports');
    }
};
